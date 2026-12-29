import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Field, Float, Int, ObjectType } from '@nestjs/graphql';
import { Equipment } from '../../equipment/equipment.entity';
import { KmRecord } from '../km-record/km-record.entity';
import { WorkOrderC32A } from '../work-order-c32a/work-order-c32-a.entity';
import { ProductionC33 } from '../production-c33/production-c33.entity';
import { Mtp9 } from '../mtp9/mtp9.entity';
import { Mtp6 } from '../mtp6/mtp6.entity';
import { RgAcumuladoService } from '../mtp9/rg-acumulado.service';
import { AlertaExplotacionDTO, ConsolidacionExplotacionDTO, ConsolidacionItemDTO } from './exp-analysis.types';

const round2 = (n: number): number => Math.round(n * 100) / 100;

/**
 * RF-EXP-27: alertas de explotación y RF-EXP-28: consolidación por brigada /
 * empresa / OSDE / organismo.
 *
 * Reglas de alerta implementadas (fuentes verificables del sistema):
 *  - RG_VENCIDA: acumulado RG del semestre >= objetivo del plan MTP-6
 *    (mismo criterio de RF-MNT-13/18, vía RgAcumuladoService).
 *  - SIN_REGISTRO_KM: equipo con km registrados en el año cuya última fecha
 *    de registro tiene más de 15 días de antigüedad.
 *  - JORNADA_INCUMPLIDA: orden C-32A con jornada efectiva (24 h - no
 *    efectivas) menor que 8 h (RF-EXP-06).
 */
@Injectable()
export class ExpAnalysisService {
  constructor(
    @InjectRepository(Equipment) private readonly equipmentRepo: Repository<Equipment>,
    @InjectRepository(KmRecord) private readonly kmRepo: Repository<KmRecord>,
    @InjectRepository(WorkOrderC32A) private readonly woRepo: Repository<WorkOrderC32A>,
    @InjectRepository(ProductionC33) private readonly c33Repo: Repository<ProductionC33>,
    @InjectRepository(Mtp9) private readonly mtp9Repo: Repository<Mtp9>,
    @InjectRepository(Mtp6) private readonly mtp6Repo: Repository<Mtp6>,
    private readonly rgService: RgAcumuladoService,
  ) {}

  private static norm(s: any): string {
    return String(s ?? '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim()
      .toUpperCase();
  }

  private static isRg(tipo: any): boolean {
    const t = ExpAnalysisService.norm(tipo);
    return t === 'RG' || t === 'REPARACION GENERAL';
  }

  private static siglaOf(d: any): string | null {
    const s = d?.sigla ?? d?.equipo ?? d?.equipoSigla ?? null;
    return s ? String(s) : null;
  }

  /** RF-EXP-27: alertas de explotación del año (y semestre opcional para RG). */
  async alertasExplotacion(year: string, semestre?: number): Promise<AlertaExplotacionDTO[]> {
    return this.alertas(year, semestre ?? 0);
  }

  private async alertas(year: string, semestre: number): Promise<AlertaExplotacionDTO[]> {
    const y = String(parseInt(year, 10));
    const out: AlertaExplotacionDTO[] = [];

    // (a) RG vencidas: acumulado >= objetivo semestral (MTP-9 vs MTP-6).
    const [reports, planes] = await Promise.all([this.mtp9Repo.find(), this.mtp6Repo.find()]);
    const siglas = new Set<string>();
    for (const r of reports) {
      const s = ExpAnalysisService.siglaOf(r.data);
      if (s) siglas.add(s);
    }
    for (const p of planes) {
      const s = p.data?.sigla ?? p.data?.equipo;
      if (s) siglas.add(String(s));
    }
    for (const sigla of [...siglas].sort()) {
      for (const s of semestre === 1 || semestre === 2 ? [semestre] : [1, 2]) {
        const acum = await this.rgService.acumuladoSemestre(sigla, y, s);
        if (acum.objetivoSemestral != null && acum.rgAcumuladoSemestre >= acum.objetivoSemestral) {
          out.push({
            tipo: 'RG_VENCIDA',
            severidad: 'alta',
            sigla,
            equipoId: null,
            mensaje: `RG vencida en S${s}: acumulado ${acum.rgAcumuladoSemestre} >= objetivo ${acum.objetivoSemestral}`,
            fecha: acum.fechaUltimaRG,
            detalle: JSON.stringify({ semestre: s, acumulado: acum.rgAcumuladoSemestre, objetivo: acum.objetivoSemestral }),
          });
        }
      }
    }

    // (b) Equipos sin registro de km hace más de 15 días.
    const kms = await this.kmRepo.find();
    const hoy = new Date().toISOString().slice(0, 10);
    const ultimaPorEquipo = new Map<string, string>();
    for (const k of kms) {
      if (!k.date || !k.date.startsWith(y)) continue;
      const cur = ultimaPorEquipo.get(k.equipmentId);
      if (!cur || k.date > cur) ultimaPorEquipo.set(k.equipmentId, k.date);
    }
    const equipos = await this.equipmentRepo.find();
    const nombreEquipo = new Map(equipos.map((e) => [e.id, e.tuition ?? e.noInventary ?? e.id] as [string, string]));
    for (const [equipoId, ultima] of ultimaPorEquipo.entries()) {
      const dias = Math.floor((new Date(hoy).getTime() - new Date(ultima).getTime()) / 86400000);
      if (dias > 15) {
        out.push({
          tipo: 'SIN_REGISTRO_KM',
          severidad: 'media',
          sigla: nombreEquipo.get(equipoId) ?? null,
          equipoId,
          mensaje: `Sin registro de km hace ${dias} días (último: ${ultima})`,
          fecha: ultima,
          detalle: JSON.stringify({ diasSinRegistro: dias, ultimaFecha: ultima }),
        });
      }
    }

    // (c) Jornada incumplida: C-32A con jornada efectiva < 8 h (RF-EXP-06).
    const ordenes = (await this.woRepo.find()).filter((r) => r.year === y);
    for (const o of ordenes) {
      const d = o.data ?? {};
      const noEfectivas =
        (d.causalesTiempos ?? []).reduce((s: number, c: any) => s + (Number(c?.horas) || 0), 0) +
        (d.interrupciones ?? []).reduce((s: number, c: any) => s + (Number(c?.horas) || 0), 0);
      const jornadaEfectiva = Math.max(24 - noEfectivas, 0);
      if (jornadaEfectiva < 8) {
        out.push({
          tipo: 'JORNADA_INCUMPLIDA',
          severidad: 'alta',
          sigla: d.sigla ? String(d.sigla) : null,
          equipoId: d.equipmentId ? String(d.equipmentId) : null,
          mensaje: `Jornada efectiva ${round2(jornadaEfectiva)} h < 8 h (no efectivas: ${round2(noEfectivas)} h)`,
          fecha: o.year && o.month ? `${o.year}-${String(o.month).padStart(2, '0')}` : null,
          detalle: JSON.stringify({ ordenId: o.id, jornadaEfectiva: round2(jornadaEfectiva), noEfectivas: round2(noEfectivas) }),
        });
      }
    }
    const orden: Record<string, number> = { alta: 0, media: 1, baja: 2 };
    return out.sort((a, b) => (orden[a.severidad] ?? 3) - (orden[b.severidad] ?? 3) || a.tipo.localeCompare(b.tipo));
  }

  /** RF-EXP-28: consolidación del año por brigada | ueb | empresa. */
  async consolidacionExplotacion(year: string, nivel: string, month?: string): Promise<ConsolidacionExplotacionDTO> {
    const y = String(parseInt(year, 10));
    const n = String(nivel ?? 'brigada').toLowerCase();
    if (!['brigada', 'ueb', 'empresa'].includes(n)) throw new Error('nivel debe ser brigada | ueb | empresa');
    const m = month != null && String(month) !== '' ? String(parseInt(month, 10)) : null;

    const items = new Map<string, ConsolidacionItemDTO>();
    const itemOf = (clave: string): ConsolidacionItemDTO =>
      items.get(clave) ?? { clave, ordenes: null, horasNoEfectivas: null, produccion: null, km: null, equipos: null };

    // Ordenes C-32A: brigada (columna) o UEB (entityCode) o empresa (equipo -> legalPersonId).
    const equipos = await this.equipmentRepo.find();
    const legalDe = new Map(equipos.map((e) => [e.id, (e as any).legalPersonId ?? (e as any).legalPerson?.id ?? null] as [string, string | null]));
    const ordenes = (await this.woRepo.find()).filter(
      (r) => r.year === y && (m == null || String(parseInt(r.month ?? '0', 10) || 0) === m),
    );
    let totalOrdenes = 0;
    if (n === 'brigada' || n === 'ueb') {
      for (const o of ordenes) {
        const d = o.data ?? {};
        const clave =
          n === 'brigada'
            ? String(o.brigade ?? d.brigade ?? '(sin brigada)').trim() || '(sin brigada)'
            : String(o.entityCode ?? '(sin UEB)').trim() || '(sin UEB)';
        const it = itemOf(clave);
        it.ordenes = (it.ordenes ?? 0) + 1;
        const noEfectivas =
          (d.causalesTiempos ?? []).reduce((s: number, c: any) => s + (Number(c?.horas) || 0), 0) +
          (d.interrupciones ?? []).reduce((s: number, c: any) => s + (Number(c?.horas) || 0), 0);
        it.horasNoEfectivas = round2((it.horasNoEfectivas ?? 0) + noEfectivas);
        items.set(clave, it);
        totalOrdenes += 1;
      }
    }

    // Producción C-33 por brigada (columna brigade) para nivel brigada.
    let totalProduccion: number | null = null;
    if (n === 'brigada') {
      const c33s = (await this.c33Repo.find()).filter(
        (r) => r.year === y && (m == null || String(parseInt(r.month ?? '0', 10) || 0) === m),
      );
      totalProduccion = 0;
      for (const r of c33s) {
        const d = r.data ?? {};
        const filas = ['filas', 'registros', 'equipos', 'rows'].map((k) => d?.[k]).find((v) => Array.isArray(v)) ?? [];
        let prod = 0;
        for (const f of filas) prod += Number(f?.produccion ?? f?.cantidad ?? 0) || 0;
        const clave = String(r.brigade ?? '(sin brigada)').trim() || '(sin brigada)';
        const it = itemOf(clave);
        it.produccion = round2((it.produccion ?? 0) + prod);
        items.set(clave, it);
        totalProduccion += prod;
      }
      totalProduccion = round2(totalProduccion);
    }

    // Km por equipo -> UEB/empresa vía legalPersonId del equipo.
    let totalKm: number | null = null;
    if (n === 'ueb' || n === 'empresa') {
      const kms = (await this.kmRepo.find()).filter((k) => k.year === y);
      totalKm = 0;
      for (const k of kms) {
        const legal = legalDe.get(k.equipmentId) ?? null;
        const clave = n === 'empresa' ? legal ?? '(sin entidad)' : legal ?? `(equipo ${k.equipmentId.slice(0, 8)})`;
        const it = itemOf(clave);
        it.km = round2((it.km ?? 0) + (Number(k.kmDia) || 0));
        items.set(clave, it);
        totalKm += Number(k.kmDia) || 0;
      }
      const equiposPorClave = new Map<string, Set<string>>();
      for (const k of kms) {
        const legal = legalDe.get(k.equipmentId) ?? null;
        const clave = n === 'empresa' ? legal ?? '(sin entidad)' : legal ?? `(equipo ${k.equipmentId.slice(0, 8)})`;
        const set = equiposPorClave.get(clave) ?? new Set<string>();
        set.add(k.equipmentId);
        equiposPorClave.set(clave, set);
      }
      for (const [clave, set] of equiposPorClave.entries()) {
        const it = itemOf(clave);
        it.equipos = set.size;
        items.set(clave, it);
      }
      totalKm = round2(totalKm);
    }

    return {
      year: y,
      month: m,
      nivel: n,
      items: [...items.values()].sort((a, b) => a.clave.localeCompare(b.clave)),
      totalProduccion,
      totalKm,
      totalOrdenes,
    };
  }
}