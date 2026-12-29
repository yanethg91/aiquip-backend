import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BalanceModel1 } from '../balance-model1/balance-model1.entity';
import { BalanceModel2 } from '../balance-model2/balance-model2.entity';
import { BalanceC39 } from '../balance-c39/balance-c39.entity';
import { BalanceValidation } from '../balance-validation/balance-validation.entity';
import { BalanceMechanization } from '../balance-mechanization/balance-mechanization.entity';
import { BalanceFreezeService } from './balance-freeze.service';
import {
  BalanceCausalPlan,
  BalanceCrossValidation,
  BalanceEdadRango,
  BalanceModel1Row,
  BalanceModel1Totals,
  BalanceModel2Fila,
  BalanceModel2Projection,
  BalanceValidationsResult,
} from './balance-calculations.types';

/** Entrada opcional del año plan para la proyección del Modelo 2 (RF-BAL-04/05/06/07). */
export interface BalancePlanInput {
  /** Fila 1: valor de la producción del año plan (pesos). */
  valorProduccionPlan?: number;
  /** Fila 25: promedio de trabajadores del año plan. */
  trabajadoresPromedioPlan?: number;
  /** Fila 32: valor de los trabajos mecanizados del año plan (pesos). */
  valorMecanizadoPlan?: number;
  /** Fila 9: máquinas básicas del año plan (si no, se usa C17 del Modelo 1). */
  maquinasBasicasPlan?: number;
  /** Incremento % de EEHP respecto al año base (RF-BAL-05). */
  incrementoEEHP?: number;
  /** Incremento % de EEMB respecto al año base (RF-BAL-05). */
  incrementoEEMB?: number;
  /** Incremento % de UP respecto al año base (RF-BAL-05). */
  incrementoUP?: number;
  /** Incremento % de CT respecto al año base (RF-BAL-05). */
  incrementoCT?: number;
  /** Fila 13: % del FHE destinado a MTP. */
  pctMTP?: number;
  /** Fila 15: % del FHE destinado a RG. */
  pctRG?: number;
  /** Fila 17: % del FHE destinado a roturas. */
  pctROT?: number;
  /** Fila 19: % del FHE por falta de organización. */
  pctFO?: number;
  /** Fila 21: % del FHE por lluvia. */
  pctLL?: number;
  /** Fila 23: % del FHE por otras causas. */
  pctOC?: number;
}

/**
 * RF-BAL-02/03/04/05/06/07/08/09/10/11/14 — cálculos del balance anual de
 * equipos sobre los payloads JSON de balance-model1 (C-39-01), balance-model2
 * (C-39-02), balance-c39 (C-39-03) y balance-mechanization (RF-BAL-12).
 *
 * Convención de payload Modelo 1 (compatibilidad hacia atrás):
 *   data = { year, entidad, parque: [ { marcaModelo, inventarioTotal (C8),
 *     paralizado (C9), mbBase (C11), valorInventarioBase (C12), sobrantes (C13),
 *     bajas (C14), reposicion (C15), ampliacion (C16), necesarioPlan (C17),
 *     aRepararPlan (C18), valorInventarioPlan (C23),
 *     edadesMotor: { "0-3": n, ... }, edadesEquipo: { ... } } ] }
 * Si el registro no trae `parque`, se interpreta como una fila única con los
 * campos escalares en la raíz de data.
 *
 * Convención de payload Modelo 2:
 *   data = { year, entidad,
 *     base: { valorProduccion (f1), valorInventario (f2), fhe (f4), fhb (f5),
 *       coefTurno (f6), horasProductivas (f7), up (f8), maquinasBasicas (f9),
 *       fhePorMb (f10), hpPorMb (f11), pctMTP (f13), pctRG (f15), pctROT (f17),
 *       pctFO (f19), pctLL (f21), pctOC (f23), disponibilidadTecnica (f24),
 *       trabajadoresPromedio (f25), eehp (f29), valorPromedioMb (f30),
 *       eemb (f31), valorMecanizado (f32), gradoMecanizacion (f33) },
 *     plan: { mismos nombres para el año plan },
 *     fhePlan: [ { causal ∈ (RG|MTO|TRAS|ORG|OTROS), valor 0..1 } ] }
 *
 * Todas las fórmulas provienen de la "Metodología para el Balance de Equipos"
 * (Dirección de Equipos, MICONS) y del formulario oficial C-39-02.
 */
@Injectable()
export class BalanceCalculationsService {
  constructor(
    @InjectRepository(BalanceModel1) private readonly m1Repo: Repository<BalanceModel1>,
    @InjectRepository(BalanceModel2) private readonly m2Repo: Repository<BalanceModel2>,
    @InjectRepository(BalanceC39) private readonly c39Repo: Repository<BalanceC39>,
    @InjectRepository(BalanceValidation) private readonly valRepo: Repository<BalanceValidation>,
    @InjectRepository(BalanceMechanization) private readonly mechRepo: Repository<BalanceMechanization>,
    private readonly freezeGuard: BalanceFreezeService,
  ) {}

  // ---------- utilidades ----------
  private static n(v: any): number | null {
    if (v == null || v === '') return null;
    const x = Number(v);
    return isNaN(x) ? null : x;
  }

  private static r(x: number | null | undefined, d = 2): number | null {
    if (x == null || isNaN(x as number)) return null;
    const f = Math.pow(10, d);
    return Math.round((x as number) * f) / f;
  }

  private static div(a: number | null | undefined, b: number | null | undefined): number | null {
    if (a == null || b == null || b === 0) return null;
    return (a as number) / (b as number);
  }

  private static normYear(year: string): string {
    const y = String(parseInt(String(year), 10));
    if (isNaN(parseInt(y, 10))) throw new Error('year inválido (yyyy)');
    return y;
  }

  private async model1Records(year: string, entidad?: string | null): Promise<BalanceModel1[]> {
    // Filtrado en memoria: el payload es JSON y el SQL crudo sobre data->>year
    // no es portable entre PostgreSQL y SQLite (tabla de balance, volumen bajo).
    const all = await this.m1Repo.find();
    let rows = all.filter((r) => String(r.data?.year ?? '') === year);
    if (entidad) {
      const ent = entidad.trim().toLowerCase();
      rows = rows.filter((r) => !r.data?.entidad || String(r.data.entidad).trim().toLowerCase() === ent);
    }
    return rows;
  }

  private async model2Record(year: string, entidad?: string | null): Promise<BalanceModel2 | null> {
    const rows = await this.model1LikeQuery(this.m2Repo, year, entidad);
    if (!rows.length) return null;
    // Puede haber varios registros del año (p. ej. tecnología C-39-03 y
    // indicadores C-39-02): se prefiere el que trae base/plan del Modelo 2.
    const conModelo = rows.filter((r) => r.data && (r.data.base || r.data.plan));
    return conModelo.length ? conModelo[0] : rows[0];
  }

  private async model1LikeQuery(repo: Repository<any>, year: string, entidad?: string | null): Promise<any[]> {
    const all: any[] = await repo.find();
    let rows = all.filter((r) => String(r.data?.year ?? '') === year);
    if (entidad) {
      const ent = entidad.trim().toLowerCase();
      rows = rows.filter((r) => !r.data?.entidad || String(r.data.entidad).trim().toLowerCase() === ent);
    }
    return rows;
  }

  // ---------- RF-BAL-02/03/08/09/10: totales del Modelo 1 ----------
  /**
   * Recorre las filas de parque del Modelo 1, recalcula C10 (parque activo =
   * C8 - C9) y consolida la fila de totales y las distribuciones de edades
   * (C19-C22). No almacena nada: todo se recalcula en cada consulta.
   */
  async model1Totals(year: string, entidad?: string | null): Promise<BalanceModel1Totals> {
    const y = BalanceCalculationsService.normYear(year);
    const records = await this.model1Records(y, entidad);
    const avisos: string[] = [];
    const filas: BalanceModel1Row[] = [];
    const motor = new Map<string, number>();
    const equipo = new Map<string, number>();

    for (const rec of records) {
      const d = rec.data ?? {};
      const parqueRows = Array.isArray(d.parque) ? d.parque : [d];
      let filasValidas = 0;
      for (const row of parqueRows) {
        const total = BalanceCalculationsService.n(row?.inventarioTotal);
        const paralizado = BalanceCalculationsService.n(row?.paralizado);
        const hasParqueCols = [
          'inventarioTotal', 'paralizado', 'mbBase', 'valorInventarioBase', 'sobrantes',
          'bajas', 'reposicion', 'ampliacion', 'necesarioPlan', 'aRepararPlan', 'valorInventarioPlan',
        ].some((k) => BalanceCalculationsService.n(row?.[k]) != null);
        if (!hasParqueCols) {
          if (Array.isArray(d.parque)) {
            avisos.push(`Registro ${rec.id.slice(0, 8)}: fila "${row?.marcaModelo ?? '?'}" sin columnas de parque (C8-C23)`);
          } else {
            avisos.push(`Registro ${rec.id.slice(0, 8)} sin columnas de parque (C8-C23): se esperaba data.parque`);
          }
          continue;
        }
        filasValidas++;
        const activo = total != null && paralizado != null ? total - paralizado : null;
        filas.push({
          marcaModelo: String(row?.marcaModelo ?? '(sin marca-modelo)'),
          inventarioTotal: total,
          paralizado: paralizado,
          activo: activo,
          mbBase: BalanceCalculationsService.n(row?.mbBase),
          valorInventarioBase: BalanceCalculationsService.n(row?.valorInventarioBase),
          sobrantes: BalanceCalculationsService.n(row?.sobrantes),
          bajas: BalanceCalculationsService.n(row?.bajas),
          reposicion: BalanceCalculationsService.n(row?.reposicion),
          ampliacion: BalanceCalculationsService.n(row?.ampliacion),
          necesarioPlan: BalanceCalculationsService.n(row?.necesarioPlan),
          aRepararPlan: BalanceCalculationsService.n(row?.aRepararPlan),
          valorInventarioPlan: BalanceCalculationsService.n(row?.valorInventarioPlan),
        });
        // C19-C22: edades del motor y del equipo (tomadas del inventario actual).
        for (const [rango, cant] of Object.entries(row?.edadesMotor ?? {})) {
          const c = BalanceCalculationsService.n(cant);
          if (c != null) motor.set(rango, (motor.get(rango) ?? 0) + c);
        }
        for (const [rango, cant] of Object.entries(row?.edadesEquipo ?? {})) {
          const c = BalanceCalculationsService.n(cant);
          if (c != null) equipo.set(rango, (equipo.get(rango) ?? 0) + c);
        }
      }
      if (!filasValidas && Array.isArray(d.parque)) {
        avisos.push(`Registro ${rec.id.slice(0, 8)}: data.parque vacío`);
      }
    }

    if (!records.length) {
      avisos.push('Sin registros de balance-model1 para el año consultado');
    }

    const sum = (key: keyof BalanceModel1Row): number | null => {
      const vals = filas.map((f) => BalanceCalculationsService.n(f[key] as any));
      if (!vals.some((v) => v != null)) return null;
      return BalanceCalculationsService.r(vals.reduce((s, v) => s + (v ?? 0), 0));
    };
    // C10 total: el activo se recalcula sobre los totales (C8 - C9).
    const totalC8 = sum('inventarioTotal');
    const totalC9 = sum('paralizado');
    const activoTotal = totalC8 != null && totalC9 != null ? totalC8 - totalC9 : sum('activo');
    // C11: si ninguna fila declara mbBase, el año base es el parque activo.
    let mbBase = sum('mbBase');
    if (mbBase == null) {
      mbBase = activoTotal;
      if (mbBase != null) avisos.push('C11 ausente en el payload: MB año base asumido como parque activo (C10)');
    }
    const total: BalanceModel1Row = {
      marcaModelo: 'TOTAL',
      inventarioTotal: totalC8,
      paralizado: totalC9,
      activo: activoTotal,
      mbBase: mbBase,
      valorInventarioBase: sum('valorInventarioBase'),
      sobrantes: sum('sobrantes'),
      bajas: sum('bajas'),
      reposicion: sum('reposicion'),
      ampliacion: sum('ampliacion'),
      necesarioPlan: sum('necesarioPlan'),
      aRepararPlan: sum('aRepararPlan'),
      valorInventarioPlan: sum('valorInventarioPlan'),
    };

    const edades = (m: Map<string, number>): BalanceEdadRango[] =>
      [...m.entries()].map(([rango, cantidad]) => ({ rango, cantidad: BalanceCalculationsService.r(cantidad) ?? 0 }));

    return {
      year: y,
      entidad: entidad ?? null as any,
      filas,
      total,
      edadesMotor: edades(motor),
      edadesEquipo: edades(equipo),
      avisos,
    };
  }

  // ---------- RF-BAL-12: valor mecanizado desde balance-mechanization ----------
  /** Suma el valor de los trabajos mecanizados (pesos) del año/entidad. */
  private async valorMecanizado(year: string, entidad?: string | null): Promise<{ total: number | null; informes: number; avisos: string[] }> {
    const qb = this.mechRepo
      .createQueryBuilder('balanceMechanization')
      .where("balanceMechanization.year = :year", { year })
      .orderBy('balanceMechanization.id', 'ASC');
    let rows = await qb.getMany();
    if (entidad) {
      const ent = entidad.trim().toLowerCase();
      rows = rows.filter((r) => !r.entityCode || String(r.entityCode).trim().toLowerCase() === ent);
    }
    if (!rows.length) return { total: null, informes: 0, avisos: [] };
    let total = 0;
    let conValor = false;
    const avisos: string[] = [];
    for (const rec of rows) {
      for (const a of rec.activities ?? []) {
        const v = BalanceCalculationsService.n((a as any)?.valorMecanizado);
        if (v != null) {
          conValor = true;
          total += v;
        }
      }
      if (!conValor && avisos.length < 1) {
        avisos.push('Los informes de mecanización no registran valorMecanizado por actividad: fila 32 no calculable desde esa fuente');
      }
    }
    return { total: conValor ? BalanceCalculationsService.r(total) : null, informes: rows.length, avisos };
  }

  // ---------- RF-BAL-04/05/06/07/11: proyección del Modelo 2 ----------
  async model2Projection(year: string, entidad?: string | null, planInput?: BalancePlanInput): Promise<BalanceModel2Projection> {
    const y = BalanceCalculationsService.normYear(year);
    const rec = await this.model2Record(y, entidad);
    const base = rec?.data?.base ?? {};
    const planRec = rec?.data?.plan ?? {};
    const p = planInput ?? {};
    const avisos: string[] = [];
    if (!rec) avisos.push(`Sin registro de balance-model2 para ${y}: se proyecta solo con los argumentos recibidos`);

    const S = (ctx: any, key: string): number | null => BalanceCalculationsService.n(ctx?.[key]);
    const pctNorm = (v: number | null): number | null => (v == null ? null : v > 1 ? v / 100 : v);

    // Fila 1 VP plan.
    const vpPlan = p.valorProduccionPlan ?? S(planRec, 'valorProduccion');
    if (vpPlan == null) avisos.push('Fila 1: falta el valor de producción del año plan (arg valorProduccionPlan o data.plan.valorProduccion)');

    // Enlaces con el Modelo 1.
    const m1 = await this.model1Totals(y, entidad);
    const filasM2: BalanceModel2Fila[] = [];

    const push = (
      numero: number,
      indicador: string,
      um: string,
      baseVal: number | null,
      planVal: number | null,
      formula: string,
    ): void => {
      const dif = planVal != null && baseVal != null ? BalanceCalculationsService.r(planVal - baseVal) : null;
      const rel = planVal != null && baseVal != null && baseVal !== 0
        ? BalanceCalculationsService.r(((planVal as number) / (baseVal as number)) * 100)
        : null;
      filasM2.push({
        numero,
        indicador,
        um,
        base: BalanceCalculationsService.r(baseVal),
        plan: BalanceCalculationsService.r(planVal),
        diferencia: dif,
        relacionPct: rel,
        formula,
      });
    };

    // Fila 2 valor de inventario plan: enlace con C23 del Modelo 1.
    const viPlan = S(planRec, 'valorInventario') ?? m1.total.valorInventarioPlan;
    if (viPlan == null) avisos.push('Fila 2: valor de inventario del año plan ausente (data.plan.valorInventario o C23 del Modelo 1)');
    // Fila 9 MB plan: enlace con C17 del Modelo 1.
    const mbPlan = p.maquinasBasicasPlan ?? S(planRec, 'maquinasBasicas') ?? m1.total.necesarioPlan;
    if (mbPlan == null) avisos.push('Fila 9: máquinas básicas del año plan ausentes (arg maquinasBasicasPlan, data.plan.maquinasBasicas o C17 del Modelo 1)');

    // Fila 31 EEMB plan: base × (1 + incremento) o VP / MB (RF-BAL-04/05).
    const eembBase = S(base, 'eemb');
    const incEEMB = pctNorm(BalanceCalculationsService.n(p.incrementoEEMB ?? S(planRec, 'incrementoEEMB')));
    let eembPlan = eembBase != null && incEEMB != null ? eembBase * (1 + incEEMB) : null;
    let eembFormula = 'F31 = EEMB base × (1 + incremento)';
    if (eembPlan == null && vpPlan != null && mbPlan != null && mbPlan !== 0) {
      eembPlan = vpPlan / mbPlan;
      eembFormula = 'F31 = F1 / F9 (valor de producción / MB)';
    } else if (eembPlan == null) {
      avisos.push('Fila 31: EEMB plan no calculable (falta EEMB base + incremento, o VP y MB del plan)');
    }
    // RF-BAL-04: MB teóricas = VP plan / EEMB plan, cruza con C17.
    const mbCalculadas = BalanceCalculationsService.div(vpPlan, eembPlan);
    if (mbCalculadas != null && mbPlan != null && Math.abs(mbCalculadas - (mbPlan as number)) > 0.5) {
      avisos.push(
        `RF-BAL-04: MB teóricas (${BalanceCalculationsService.r(mbCalculadas)}) difieren del parque necesario C17 (${BalanceCalculationsService.r(mbPlan)}); revisar producción o efectividad`,
      );
    }

    // Fila 29 EEHP plan; fila 7 HP = VP / EEHP.
    const eehpBase = S(base, 'eehp');
    const incEEHP = pctNorm(BalanceCalculationsService.n(p.incrementoEEHP ?? S(planRec, 'incrementoEEHP')));
    const eehpPlan = eehpBase != null && incEEHP != null ? eehpBase * (1 + incEEHP) : null;
    if (eehpPlan == null) avisos.push('Fila 29: EEHP plan no calculable (falta EEHP base y % de incremento)');
    const hpPlan = BalanceCalculationsService.div(vpPlan, eehpPlan);

    // Fila 8 UP plan = UP base × (1 + incremento); fila 4 FHE = HP / UP.
    const upBase = pctNorm(S(base, 'up'));
    const incUP = pctNorm(BalanceCalculationsService.n(p.incrementoUP ?? S(planRec, 'incrementoUP')));
    const upPlan = upBase != null && incUP != null ? upBase * (1 + incUP) : null;
    if (upPlan == null) avisos.push('Fila 8: UP plan no calculable (falta UP base y % de incremento)');
    const fhePlan = BalanceCalculationsService.div(hpPlan, upPlan);

    // Fila 10 FHE/MB; fila 6 CT = FHE/MB / 2240; fila 5 FHB = FHE / CT.
    const fhePorMb = BalanceCalculationsService.div(fhePlan, mbPlan);
    const ctPlan = BalanceCalculationsService.div(fhePorMb, 2240);
    const fhbPlan = fhePlan != null && ctPlan != null && ctPlan !== 0 ? fhePlan / ctPlan : null;

    // Fila 25 TP; fila 26 PT = VP / TP; filas 27-28 por mil.
    const tpPlan = p.trabajadoresPromedioPlan ?? S(planRec, 'trabajadoresPromedio') ?? S(base, 'trabajadoresPromedio');
    const ptPlan = BalanceCalculationsService.div(vpPlan, tpPlan);
    const mbPorMmp = vpPlan != null && vpPlan !== 0 && mbPlan != null ? ((mbPlan as number) / (vpPlan as number)) * 1000 : null;
    const mbPorMilTrab = tpPlan != null && tpPlan !== 0 && mbPlan != null ? ((mbPlan as number) / (tpPlan as number)) * 1000 : null;

    // Fila 3 RFB = VP / valor de inventario.
    const rfbPlan = BalanceCalculationsService.div(vpPlan, viPlan);

    // Fila 30 valor promedio por MB = inventario plan / MB.
    const vpPorMb = BalanceCalculationsService.div(viPlan, mbPlan);

    // Filas 32-33: VM y grado de mecanización (RF-BAL-12).
    let vmPlan = p.valorMecanizadoPlan ?? S(planRec, 'valorMecanizado');
    if (vmPlan == null) {
      const vm = await this.valorMecanizado(y, entidad);
      avisos.push(...vm.avisos);
      vmPlan = vm.total;
      if (vmPlan == null && vm.informes === 0) {
        avisos.push('Fila 32: sin informes de balance-mechanization para el año; valor mecanizado no calculable');
      }
    }
    const gmPlan = vpPlan != null && vpPlan !== 0 && vmPlan != null ? ((vmPlan as number) / (vpPlan as number)) * 100 : null;

    // Publicación de filas (solo las que tienen base o plan conocidos).
    if (vpPlan != null || S(base, 'valorProduccion') != null) push(1, 'Valor de Producción (VP)', 'Mp', S(base, 'valorProduccion'), vpPlan, 'dato de planificación');
    if (viPlan != null || S(base, 'valorInventario') != null) push(2, 'Valor de los Inventarios', 'Mp', S(base, 'valorInventario'), viPlan, 'C23 Modelo 1 / dato');
    if (rfbPlan != null || S(base, 'fondosBasicos') != null) push(3, 'Rendimiento de Fondos Básicos (RFB)', 'U', S(base, 'fondosBasicos'), rfbPlan, 'F3 = F1 / F2');
    if (fhePlan != null || S(base, 'fhe') != null) push(4, 'Fondo Horario de Explotación (FHE)', 'Mh', S(base, 'fhe'), fhePlan, 'F4 = F7 / F8');
    if (fhbPlan != null || S(base, 'fhb') != null) push(5, 'Fondo Horario Bruto (FHB)', 'Mh', S(base, 'fhb'), fhbPlan, 'F5 = F4 / F6');
    if (ctPlan != null || S(base, 'coefTurno') != null) push(6, 'Coeficiente de Turno (CT)', 'U', S(base, 'coefTurno'), ctPlan, 'F6 = F10 / 2240');
    if (hpPlan != null || S(base, 'horasProductivas') != null) push(7, 'Horas Productivas (HP)', 'Mh', S(base, 'horasProductivas'), hpPlan, 'F7 = F1 / F29');
    if (upPlan != null || S(base, 'up') != null) push(8, 'Utilización Productiva (UP)', '%', S(base, 'up'), upPlan, 'F8 = UP base × (1 + incremento)');
    if (mbPlan != null || S(base, 'maquinasBasicas') != null) push(9, 'Cantidad de Máquinas Básicas (MB)', 'U', S(base, 'maquinasBasicas'), mbPlan, 'C17 Modelo 1 / F1 / F31');
    if (fhePorMb != null || S(base, 'fhePorMb') != null) push(10, 'FHE por MB', 'Mh', S(base, 'fhePorMb'), fhePorMb, 'F10 = F4 / F9');
    if (hpPlan != null && mbPlan != null) push(11, 'Horas Productivas por MB', 'Mh', S(base, 'hpPorMb'), BalanceCalculationsService.div(hpPlan, mbPlan), 'F11 = F7 / F9');

    // Causales oficiales del FHE plan (RF-BAL-06/07): % y horas.
    const pctOf = (key: string, argVal?: number): number | null => {
      const arg = pctNorm(BalanceCalculationsService.n(argVal));
      const recPlan = pctNorm(S(planRec, key));
      const recBase = pctNorm(S(base, key));
      const v = arg ?? recPlan ?? recBase;
      return v == null ? null : v * 100;
    };
    const pctMTP = pctOf('pctMTP', p.pctMTP);
    const pctRG = pctOf('pctRG', p.pctRG);
    const pctROT = pctOf('pctROT', p.pctROT);
    const pctFO = pctOf('pctFO', p.pctFO);
    const pctLL = pctOf('pctLL', p.pctLL);
    const pctOC = pctOf('pctOC', p.pctOC);
    const horasDe = (pct: number | null): number | null =>
      pct != null && fhePlan != null ? ((fhePlan as number) * pct) / 100 : null;
    const causales: BalanceCausalPlan[] = [
      { causal: 'MTP', porcentaje: BalanceCalculationsService.r(pctMTP), horas: BalanceCalculationsService.r(horasDe(pctMTP)) },
      { causal: 'RG', porcentaje: BalanceCalculationsService.r(pctRG), horas: BalanceCalculationsService.r(horasDe(pctRG)) },
      { causal: 'ROT', porcentaje: BalanceCalculationsService.r(pctROT), horas: BalanceCalculationsService.r(horasDe(pctROT)) },
      { causal: 'FO', porcentaje: BalanceCalculationsService.r(pctFO), horas: BalanceCalculationsService.r(horasDe(pctFO)) },
      { causal: 'LL', porcentaje: BalanceCalculationsService.r(pctLL), horas: BalanceCalculationsService.r(horasDe(pctLL)) },
      { causal: 'OC', porcentaje: BalanceCalculationsService.r(pctOC), horas: BalanceCalculationsService.r(horasDe(pctOC)) },
    ];
    if (fhePlan != null) {
      push(12, 'Horas por MTP', 'Mh', S(base, 'horasMTP'), horasDe(pctMTP), 'F12 = F4 × F13');
      push(14, 'Horas por RG', 'Mh', S(base, 'horasRG'), horasDe(pctRG), 'F14 = F4 × F15');
      push(16, 'Horas por Roturas', 'Mh', S(base, 'horasROT'), horasDe(pctROT), 'F16 = F4 × F17');
      push(18, 'Horas por FO', 'Mh', S(base, 'horasFO'), horasDe(pctFO), 'F18 = F4 × F19');
      push(20, 'Horas por Lluvia', 'Mh', S(base, 'horasLL'), horasDe(pctLL), 'F20 = F4 × F21');
      push(22, 'Horas por Otras Causas', 'Mh', S(base, 'horasOC'), horasDe(pctOC), 'F22 = F4 × F23');
    }

    // RF-BAL-07: disponibilidad técnica = 100 - (%MTP + %RG + %ROT).
    let disponibilidad: number | null = null;
    if (pctMTP != null && pctRG != null && pctROT != null) {
      disponibilidad = BalanceCalculationsService.r(100 - (pctMTP + pctRG + pctROT));
      if (disponibilidad < 0) {
        avisos.push('RF-BAL-07: la suma %MTP + %RG + %ROT excede 100; revisar los porcentajes proyectados');
      }
    } else {
      const recDisp = pctNorm(S(planRec, 'disponibilidadTecnica'));
      disponibilidad = recDisp != null ? BalanceCalculationsService.r(recDisp * 100) : null;
      if (disponibilidad == null) {
        avisos.push('RF-BAL-07: disponibilidad técnica no calculable (faltan %MTP, %RG o %ROT del plan)');
      }
    }
    push(24, 'Disponibilidad Técnica (CDT)', '%', S(base, 'disponibilidadTecnica'), disponibilidad, 'F24 = 100 - (F13 + F15 + F17)');

    if (tpPlan != null || S(base, 'trabajadoresPromedio') != null) push(25, 'Trabajadores Promedio (TP)', 'U', S(base, 'trabajadoresPromedio'), tpPlan, 'dato de capital humano');
    if (ptPlan != null || S(base, 'productividad') != null) push(26, 'Productividad por Trabajador (PT)', 'Mp', S(base, 'productividad'), ptPlan, 'F26 = F1 / F25');
    if (mbPorMmp != null) push(27, 'MBS por Millón de Pesos (MBS/MMP)', 'U', S(base, 'mbPorMmp'), mbPorMmp, 'F27 = F9 / F1 × 1000');
    if (mbPorMilTrab != null) push(28, 'MBS por 1000 Trabajadores (MBS/1000T)', 'U', S(base, 'mbPorMilTrab'), mbPorMilTrab, 'F28 = F9 / F25 × 1000');
    if (eehpPlan != null || eehpBase != null) push(29, 'Efectividad Económica por HP (EE/HP)', 'P', eehpBase, eehpPlan, 'F29 = EEHP base × (1 + incremento)');
    if (vpPorMb != null || S(base, 'valorPromedioMb') != null) push(30, 'Valor Promedio por MB (VP/MBS)', 'Mp', S(base, 'valorPromedioMb'), vpPorMb, 'F30 = F2 / F9');
    if (eembPlan != null || eembBase != null) push(31, 'Efectividad Económica por MB (EE/MB)', 'Mp', eembBase, eembPlan, eembFormula);
    if (vmPlan != null || S(base, 'valorMecanizado') != null) push(32, 'Valor de los Trabajos Mecanizados (VM)', 'Mp', S(base, 'valorMecanizado'), vmPlan, 'certificaciones de obras / balance-mechanization');
    if (gmPlan != null || S(base, 'gradoMecanizacion') != null) push(33, 'Grado de Mecanización (GM)', '%', S(base, 'gradoMecanizacion'), gmPlan, 'F33 = F32 / F1 × 100');

    // fhePlan tipado (RG|MTO|TRAS|ORG|OTROS, valor 0..1) del registro.
    if (Array.isArray(rec?.data?.fhePlan) && fhePlan != null) {
      for (const item of rec.data.fhePlan) {
        const causal = String(item?.causal ?? '').toUpperCase();
        const v = BalanceCalculationsService.n(item?.valor);
        if (v == null) continue;
        causales.push({
          causal,
          porcentaje: BalanceCalculationsService.r(v * 100),
          horas: BalanceCalculationsService.r((fhePlan as number) * v),
        });
      }
    }

    return {
      year: y,
      entidad: entidad ?? (rec?.data?.entidad ?? null) as any,
      filas: filasM2,
      disponibilidadTecnicaPct: disponibilidad,
      totalMaquinasBasicas: BalanceCalculationsService.r(mbPlan),
      maquinasBasicasCalculadas: BalanceCalculationsService.r(mbCalculadas),
      valorMecanizado: BalanceCalculationsService.r(vmPlan),
      gradoMecanizacionPct: BalanceCalculationsService.r(gmPlan),
      causales,
      avisos,
    };
  }

  // ---------- RF-BAL-14: validaciones cruzadas V1-V4 ----------
  /**
   * V1: MB año base — Modelo 1 total C11 = Modelo 2 fila 9 col 5.
   * V2: valor de inventario base — Modelo 1 total C12 = Modelo 2 fila 2 col 5.
   * V3: MB año plan — Modelo 1 total C17 = Modelo 2 fila 9 col 6.
   * V4: valor de inventario plan — Modelo 1 total C23 = Modelo 2 fila 2 col 6.
   */
  async crossValidations(year: string, entidad?: string | null, tolerancia = 0.01): Promise<BalanceValidationsResult> {
    const y = BalanceCalculationsService.normYear(year);
    const m1 = await this.model1Totals(y, entidad);
    const rec = await this.model2Record(y, entidad);
    const base = rec?.data?.base ?? {};
    const planRec = rec?.data?.plan ?? {};

    const mk = (codigo: string, descripcion: string, v1: number | null, v2: number | null, detalleAusente: string): BalanceCrossValidation => {
      if (v1 == null || v2 == null) {
        return { codigo, descripcion, modelo1: BalanceCalculationsService.r(v1), modelo2: BalanceCalculationsService.r(v2), ok: false, detalle: detalleAusente };
      }
      const dif = Math.abs(v1 - v2);
      return {
        codigo,
        descripcion,
        modelo1: BalanceCalculationsService.r(v1),
        modelo2: BalanceCalculationsService.r(v2),
        ok: dif <= tolerancia,
        detalle: dif <= tolerancia ? `Cuadra (diferencia ${BalanceCalculationsService.r(dif)})` : `Descuadre de ${BalanceCalculationsService.r(dif)} (tolerancia ${tolerancia})`,
      };
    };

    const mbPlanM2 = BalanceCalculationsService.n(planRec.maquinasBasicas);
    const viPlanM2 = BalanceCalculationsService.n(planRec.valorInventario);
    const validaciones: BalanceCrossValidation[] = [
      mk('V1', 'MB año base: Modelo 1 (C11) = Modelo 2 (fila 9, col 5)', m1.total.mbBase, BalanceCalculationsService.n(base.maquinasBasicas), 'Falta C11 del Modelo 1 o fila 9 base del Modelo 2'),
      mk('V2', 'Valor de inventario base: Modelo 1 (C12) = Modelo 2 (fila 2, col 5)', m1.total.valorInventarioBase, BalanceCalculationsService.n(base.valorInventario), 'Falta C12 del Modelo 1 o fila 2 base del Modelo 2'),
      mk('V3', 'MB año plan: Modelo 1 (C17) = Modelo 2 (fila 9, col 6)', m1.total.necesarioPlan, mbPlanM2, mbPlanM2 == null && m1.total.necesarioPlan != null ? 'Modelo 2 sin fila 9 planificada (data.plan.maquinasBasicas)' : 'Falta C17 del Modelo 1 o fila 9 plan del Modelo 2'),
      mk('V4', 'Valor de inventario plan: Modelo 1 (C23) = Modelo 2 (fila 2, col 6)', m1.total.valorInventarioPlan, viPlanM2, viPlanM2 == null && m1.total.valorInventarioPlan != null ? 'Modelo 2 sin fila 2 planificada (data.plan.valorInventario)' : 'Falta C23 del Modelo 1 o fila 2 plan del Modelo 2'),
    ];
    const allOk = validaciones.every((v) => v.ok);
    return { year: y, entidad: entidad ?? null as any, validaciones, allOk };
  }

  /** RF-BAL-14: ejecuta V1-V4 y guarda el resultado en balance-validation. */
  async saveValidations(year: string, entidad?: string | null, tolerancia = 0.01): Promise<BalanceValidationsResult> {
    const result = await this.crossValidations(year, entidad, tolerancia);
    const rec = this.valRepo.create({
      data: {
        year: result.year,
        entidad: entidad ?? null,
        tipo: 'VALIDACIONES_V1_V4',
        validaciones: result.validaciones,
        allOk: result.allOk,
        savedAt: new Date().toISOString(),
      },
    });
    await this.valRepo.save(rec);
    return result;
  }

  // ---------- RF-BAL-14: congelado (delegado en BalanceFreezeService) ----------
  freeze(year: string, entidad?: string | null, motivo?: string | null) {
    return this.freezeGuard.freeze(year, entidad, motivo);
  }

  unfreeze(year: string, entidad?: string | null) {
    return this.freezeGuard.unfreeze(year, entidad);
  }

  async freezeState(year: string, entidad?: string | null) {
    const y = BalanceCalculationsService.normYear(year);
    const frozen = await this.freezeGuard.findFrozen(y, entidad);
    return {
      frozen: frozen != null,
      year: y,
      entidad: entidad ?? null as any,
      frozenAt: frozen?.data?.frozenAt ?? null as any,
      motivo: frozen?.data?.motivo ?? null as any,
    };
  }
}
