import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Field, Float, Int, ObjectType } from '@nestjs/graphql';
import { Mtp11 } from './mtp11.entity';
import { Equipment } from '../../equipment/equipment.entity';
import { FuelCostRule } from '../../hourly-cost/fuel-cost-rule/fuel-cost-rule.entity';

/** RF-MNT-16: consumo mensual consolidado de un equipo. */
@ObjectType('ConsumoMensualEquipo')
export class ConsumoMensualEquipoDTO {
  @Field(() => String)
  sigla: string;

  @Field(() => String, { nullable: true })
  marca: string;

  @Field(() => String, { nullable: true })
  modelo: string;

  /** Días con registro en el período consultado. */
  @Field(() => Int)
  dias: number;

  @Field(() => Float)
  litrosTotal: number;

  /** Litros por mes [1..12]; null el mes sin registros. */
  @Field(() => [Float], { nullable: 'items' })
  porMes: (number | null)[];
}

/** RF-MNT-16: consolidación por marca-modelo. */
@ObjectType('ConsumoMarcaModelo')
export class ConsumoMarcaModeloDTO {
  @Field(() => String)
  marca: string;

  @Field(() => String)
  modelo: string;

  @Field(() => Int)
  equipos: number;

  @Field(() => Int)
  dias: number;

  @Field(() => Float)
  litrosTotal: number;
}

/** RF-MNT-05: resultado de la conversión horas/km a litros. */
@ObjectType('ConversionLitros')
export class ConversionLitrosDTO {
  @Field(() => Float, { nullable: true })
  horas: number;

  @Field(() => Float, { nullable: true })
  km: number;

  @Field(() => Float, { nullable: true })
  consumoPorHora: number;

  @Field(() => Float, { nullable: true })
  consumoPorKm: number;

  @Field(() => Float)
  litrosTeoricos: number;

  @Field(() => String, { nullable: true })
  reglaAplicada: string;
}

const round2 = (n: number): number => Math.round(n * 100) / 100;

/**
 * RF-MNT-14: combustible diario de la libreta (MTP-11) como campos tipados.
 *
 * Convención de payload (compatibilidad hacia atrás): data.combustible =
 * { fecha, litros, tipoCombustible? } junto a data.bitacora del día.
 * Registros antiguos sin data.combustible siguen aceptándose.
 * RF-MNT-05: conversión horas/km -> litros con el consumo teórico vigente.
 * RF-MNT-16: consumo mensual por equipo y consolidado por marca-modelo.
 */
@Injectable()
export class Mtp11Service extends PaginatedCrudService<Mtp11> {
  constructor(
    @InjectRepository(Mtp11) repo: Repository<Mtp11>,
    @InjectRepository(Equipment) private readonly equipmentRepo: Repository<Equipment>,
    @InjectRepository(FuelCostRule) private readonly fuelRepo: Repository<FuelCostRule>,
  ) {
    super(repo, 'mtp11');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }

  private static validarCombustible(data: any): void {
    if (!data || typeof data !== 'object' || data.combustible == null) return;
    const c = data.combustible;
    const litros = Number(c?.litros ?? c?.cantidad ?? null);
    if (litros != null && (isNaN(litros) || litros < 0)) {
      throw new Error('combustible.litros debe ser >= 0');
    }
    const fecha = c?.fecha ?? null;
    if (fecha && !/^\d{4}-\d{2}-\d{2}/.test(String(fecha))) {
      throw new Error('combustible.fecha debe ser ISO yyyy-mm-dd');
    }
  }

  async createWithValidation(input: any): Promise<Mtp11> {
    Mtp11Service.validarCombustible(input?.data);
    return this.create(input);
  }

  async updateWithValidation(input: any): Promise<Mtp11> {
    Mtp11Service.validarCombustible(input?.data);
    return this.update(input);
  }

  /** RF-MNT-05: consumo teórico vigente (regla de combustible activa más reciente). */
  async consumoTeoricoVigente(): Promise<{
    code: string;
    name: string;
    consumptionPerHour: number;
    pricePerUnit: number;
    currency: string;
    effectiveDate: string;
  } | null> {
    const reglas = await this.fuelRepo.find();
    const activas = reglas
      .filter((r) => r.isActive !== false)
      .sort((a, b) => {
        const fa = a.effectiveDate ? new Date(a.effectiveDate).getTime() : 0;
        const fb = b.effectiveDate ? new Date(b.effectiveDate).getTime() : 0;
        return fb - fa;
      });
    const r = activas[0];
    if (!r) return null;
    return {
      code: r.code ?? null,
      name: r.name ?? null,
      consumptionPerHour: r.consumptionPerHour != null ? Number(r.consumptionPerHour) : null,
      pricePerUnit: r.pricePerUnit != null ? Number(r.pricePerUnit) : null,
      currency: r.currency ?? null,
      effectiveDate: r.effectiveDate ? new Date(r.effectiveDate).toISOString().slice(0, 10) : null,
    };
  }

  /**
   * RF-MNT-05: conversión de horas/km a litros con el consumo teórico vigente.
   * litros = horas * consumoPorHora + km * consumoPorKm. Si no se pasa el
   * consumo por hora, se toma la regla de combustible activa más reciente.
   */
  async conversionLitros(
    horas?: number,
    km?: number,
    consumoPorHora?: number,
    consumoPorKm?: number,
  ): Promise<ConversionLitrosDTO> {
    const h = horas != null && Number(horas) >= 0 ? Number(horas) : null;
    const k = km != null && Number(km) >= 0 ? Number(km) : null;
    let cph = consumoPorHora != null && Number(consumoPorHora) >= 0 ? Number(consumoPorHora) : null;
    const cpk = consumoPorKm != null && Number(consumoPorKm) >= 0 ? Number(consumoPorKm) : null;
    let reglaAplicada: string | null = null;
    if (cph == null) {
      const teorico = await this.consumoTeoricoVigente();
      if (teorico && teorico.consumptionPerHour != null) {
        cph = teorico.consumptionPerHour;
        reglaAplicada = teorico.code ? `${teorico.code} — ${teorico.name ?? ''}`.trim() : teorico.name ?? null;
      }
    }
    if (h == null && k == null) throw new Error('debe indicar horas o km a convertir');
    if (h != null && cph == null) {
      throw new Error('sin consumoPorHora vigente: indíquelo o registre una regla de combustible activa');
    }
    const litros = (h != null && cph != null ? h * cph : 0) + (k != null && cpk != null ? k * cpk : 0);
    return {
      horas: h,
      km: k,
      consumoPorHora: cph,
      consumoPorKm: cpk,
      litrosTeoricos: round2(litros),
      reglaAplicada,
    };
  }

  /**
   * RF-MNT-16: consumo mensual por equipo (de la libreta MTP-11) y
   * consolidación por marca-modelo vía el clasificador del equipo. La sigla
   * del registro se casa con equipment.tuition (o noInventary/serial) sin
   * acentos ni mayúsculas.
   */
  async consumoPorMarcaModelo(
    year?: string,
    month?: string,
  ): Promise<{ year: string; month: string; equipos: ConsumoMensualEquipoDTO[]; marcasModelos: ConsumoMarcaModeloDTO[] }> {
    const y = year != null && String(year) !== '' ? String(parseInt(year, 10)) : null;
    const m = month != null && String(month) !== '' ? String(parseInt(month, 10)) : null;
    const registros: { sigla: string; fecha: string; litros: number }[] = [];
    const all = await this.repo.createQueryBuilder('mtp11').orderBy('mtp11.id', 'DESC').getMany();
    for (const rec of all) {
      const d = rec.data ?? {};
      const c = d.combustible;
      if (!c) continue;
      const sig = String(d.sigla ?? d.equipo ?? '').trim();
      if (!sig) continue;
      const fecha = String(c.fecha ?? '');
      if (y && !fecha.startsWith(y)) continue;
      if (m && !fecha.startsWith(`${y}-${String(parseInt(month as string, 10)).padStart(2, '0')}`)) continue;
      registros.push({ sigla: sig, fecha, litros: Number(c.litros ?? c.cantidad ?? 0) || 0 });
    }
    const siglasNorm = new Set(registros.map((r) => Mtp11Service.normSigla(r.sigla)));
    const equipos = siglasNorm.size
      ? await this.equipmentRepo.find({ relations: ['classifier', 'classifier.brand', 'classifier.model'] })
      : [];
    const meta = new Map<string, { marca: string; modelo: string }>();
    for (const e of equipos) {
      const marca = ((e.classifier as any)?.brand?.name ?? null) as string | null;
      const modelo = ((e.classifier as any)?.model?.name ?? null) as string | null;
      for (const cand of [e.tuition, e.noInventary, e.serial]) {
        if (cand) meta.set(Mtp11Service.normSigla(String(cand)), { marca, modelo });
      }
    }
    const porEquipo = new Map<string, { litros: number; dias: number; porMes: (number | null)[] }>();
    for (const r of registros) {
      const key = Mtp11Service.normSigla(r.sigla);
      const cur = porEquipo.get(key) ?? { litros: 0, dias: 0, porMes: Array.from({ length: 12 }, () => null) };
      cur.litros += r.litros;
      cur.dias += 1;
      const mes = parseInt(r.fecha.slice(5, 7), 10);
      if (mes >= 1 && mes <= 12) cur.porMes[mes - 1] = round2((cur.porMes[mes - 1] ?? 0) + r.litros);
      porEquipo.set(key, cur);
    }
    const equiposOut: ConsumoMensualEquipoDTO[] = [];
    for (const [key, v] of porEquipo.entries()) {
      const info = meta.get(key);
      equiposOut.push({
        sigla: registros.find((r) => Mtp11Service.normSigla(r.sigla) === key)?.sigla ?? key,
        marca: info?.marca ?? null,
        modelo: info?.modelo ?? null,
        dias: v.dias,
        litrosTotal: round2(v.litros),
        porMes: v.porMes,
      });
    }
    const porMarca = new Map<string, ConsumoMarcaModeloDTO>();
    for (const e of equiposOut) {
      const key = `${e.marca ?? '(sin marca)'}||${e.modelo ?? '(sin modelo)'}`;
      const cur =
        porMarca.get(key) ??
        { marca: e.marca ?? '(sin marca)', modelo: e.modelo ?? '(sin modelo)', equipos: 0, dias: 0, litrosTotal: 0 };
      cur.equipos += 1;
      cur.dias += e.dias;
      cur.litrosTotal += e.litrosTotal;
      porMarca.set(key, cur);
    }
    return {
      year: y ?? '(todos)',
      month: m,
      equipos: equiposOut.sort((a, b) => a.sigla.localeCompare(b.sigla)),
      marcasModelos: [...porMarca.values()]
        .map((x) => ({ ...x, litrosTotal: round2(x.litrosTotal) }))
        .sort((a, b) => b.litrosTotal - a.litrosTotal),
    };
  }

  private static normSigla(s: string): string {
    return String(s ?? '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim()
      .toUpperCase();
  }

  /** RF-MNT-14: libreta de combustible por equipo (y mes opcional), agregada. */
  async combustibleLibreta(
    sigla: string,
    year?: string,
    month?: string,
  ): Promise<{ sigla: string; dias: number; litrosTotal: number; registros: { fecha: string; litros: number; tipoCombustible: string }[] }> {
    const qb = this.repo.createQueryBuilder('mtp11').orderBy('mtp11.id', 'DESC');
    const all = await qb.getMany();
    const registros: { fecha: string; litros: number; tipoCombustible: string }[] = [];
    for (const rec of all) {
      const d = rec.data ?? {};
      const c = d.combustible;
      const sig = d.sigla ?? d.equipo ?? null;
      if (!c || (sigla && sig && String(sig).toLowerCase() !== String(sigla).toLowerCase())) continue;
      const fecha = String(c.fecha ?? '');
      if (year && !fecha.startsWith(String(parseInt(year, 10)))) continue;
      if (month && !fecha.startsWith(`${parseInt(year, 10)}-${String(parseInt(month, 10)).padStart(2, '0')}`)) continue;
      registros.push({
        fecha,
        litros: Number(c.litros ?? c.cantidad ?? 0) || 0,
        tipoCombustible: String(c.tipoCombustible ?? c.tipo ?? ''),
      });
    }
    return {
      sigla,
      dias: registros.length,
      litrosTotal: Math.round(registros.reduce((s, r) => s + r.litros, 0) * 100) / 100,
      registros: registros.sort((a, b) => a.fecha.localeCompare(b.fecha)),
    };
  }
}
