import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { In } from 'typeorm';
import {
  BalanceMechanization,
  MechanizationLine,
  MechanizationSummary,
} from './balance-mechanization.entity';
import { BalanceFreezeService } from '../balance-calculations/balance-freeze.service';

/**
 * RF-BAL-12: informe de trabajos mecanizados y grado de mecanización.
 *
 * Reglas de negocio:
 *  - Un informe por año y UEB (entityCode).
 *  - Líneas por actividad con UT mecanizada y UT manual (>= 0).
 *  - Grado de mecanización = UT mec / UT total; se recalcula en cada query
 *    (criterio de aceptación: cálculo del grado de mecanización).
 */
@Injectable()
export class BalanceMechanizationService extends PaginatedCrudService<BalanceMechanization> {
  constructor(
    @InjectRepository(BalanceMechanization) repo: Repository<BalanceMechanization>,
    private readonly freeze: BalanceFreezeService,
  ) {
    super(repo, 'balanceMechanization');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }

  /** Normaliza y valida las líneas del informe; agrega utTotal y grado por línea. */
  private static normalizeActivities(activities: any[]): MechanizationLine[] {
    if (!Array.isArray(activities)) return [];
    return activities.map((a) => {
      const mec = Number(a?.utMecanizada ?? 0);
      const man = Number(a?.utManual ?? 0);
      if (isNaN(mec) || isNaN(man) || mec < 0 || man < 0) {
        throw new Error(`Actividad "${a?.actividad ?? '?'}": las UT deben ser números >= 0`);
      }
      const total = mec + man;
      // RF-BAL-12: valor de la actividad ejecutada mecanizadamente (pesos),
      // coordinado con las certificaciones de obras; opcional y >= 0.
      const valor =
        a?.valorMecanizado == null || (a as any)?.valorMecanizado === ''
          ? null
          : Number((a as any).valorMecanizado);
      if (valor != null && (isNaN(valor) || valor < 0)) {
        throw new Error(`Actividad "${a?.actividad ?? '?'}": valorMecanizado debe ser un número >= 0`);
      }
      return {
        actividad: String(a?.actividad ?? 'sin nombre'),
        utMecanizada: mec,
        utManual: man,
        utTotal: total,
        gradoMecanizacion: total > 0 ? Math.round((mec / total) * 10000) / 10000 : null,
        valorMecanizado: valor,
      };
    });
  }

  private static summaryOf(b: BalanceMechanization): MechanizationSummary {
    const acts = BalanceMechanizationService.normalizeActivities(b.activities ?? []);
    const mec = acts.reduce((s, a) => s + a.utMecanizada, 0);
    const man = acts.reduce((s, a) => s + a.utManual, 0);
    const total = mec + man;
    const grado = total > 0 ? Math.round((mec / total) * 10000) / 10000 : null;
    return {
      balanceId: b.id,
      entityCode: b.entityCode,
      year: b.year,
      totalActividades: acts.length,
      totalUTMecanizada: Math.round(mec * 100) / 100,
      totalUTManual: Math.round(man * 100) / 100,
      totalUT: Math.round(total * 100) / 100,
      valorMecanizadoTotal: Math.round(acts.reduce((s, a) => s + (a.valorMecanizado ?? 0), 0) * 100) / 100,
      gradoMecanizacion: grado,
      gradoMecanizacionPct: grado == null ? null : Math.round(grado * 10000) / 100,
    };
  }

  async createWithValidation(input: any): Promise<BalanceMechanization> {
    if (!input.year || !/^\d{4}$/.test(String(input.year))) throw new Error('year inválido (yyyy)');
    if (!Array.isArray(input.activities) || input.activities.length === 0) {
      throw new Error('el informe requiere al menos una actividad');
    }
    const activities = BalanceMechanizationService.normalizeActivities(input.activities);
    // RF-BAL-14: el balance certificado no admite modificaciones.
    await this.freeze.assertNotFrozen(input.year, input.entityCode);
    return this.create({ ...input, activities });
  }

  async updateWithValidation(input: any): Promise<BalanceMechanization> {
    const patch: Record<string, any> = { ...input };
    if (input.activities) {
      patch.activities = BalanceMechanizationService.normalizeActivities(input.activities);
    }
    await this.assertNotFrozenById(input?.id, patch);
    return this.update(patch);
  }

  /** RF-BAL-14: rechaza create/update/remove de un año congelado. */
  async remove(ids: any[]): Promise<boolean> {
    const rows = await (this.repo as Repository<BalanceMechanization>).find({ where: { id: In(ids) } });
    for (const r of rows) await this.freeze.assertNotFrozen(r.year, r.entityCode);
    return super.remove(ids);
  }

  private async assertNotFrozenById(id: any, data: any): Promise<void> {
    if (id) {
      const rec = await (this.repo as Repository<BalanceMechanization>).findOneBy({ id });
      if (rec) await this.freeze.assertNotFrozen(rec.year, rec.entityCode);
    }
    if (data?.year) await this.freeze.assertNotFrozen(data.year, data.entityCode);
  }

  /** Totales del informe por id (recalculados). */
  async summaryOfId(id: string): Promise<MechanizationSummary> {
    const b = await this.findOneById(id);
    if (!b) throw new Error('Informe de mecanización no encontrado');
    return BalanceMechanizationService.summaryOf(b);
  }

  /** Resumen por año y UEB (criterio: CRUD por año/UEB con cálculo del grado). */
  async summaryByYearUeb(year: string, entityCode?: string): Promise<MechanizationSummary> {
    const qb = this.repo
      .createQueryBuilder('balanceMechanization')
      .where('balanceMechanization.year = :year', { year: String(parseInt(year, 10)) });
    if (entityCode) {
      qb.andWhere('LOWER(balanceMechanization.entityCode) = LOWER(:ec)', { ec: entityCode });
    }
    qb.orderBy('balanceMechanization.id', 'DESC');
    const reports = await qb.getMany();
    if (!reports.length) throw new Error('Sin informes de mecanización para ese año/UEB');
    const acts = reports.flatMap((b) => BalanceMechanizationService.normalizeActivities(b.activities ?? []));
    const mec = acts.reduce((s, a) => s + a.utMecanizada, 0);
    const man = acts.reduce((s, a) => s + a.utManual, 0);
    const total = mec + man;
    const grado = total > 0 ? Math.round((mec / total) * 10000) / 10000 : null;
    return {
      balanceId: reports.length === 1 ? reports[0].id : null as any,
      entityCode: entityCode ?? reports[0].entityCode,
      year: String(parseInt(year, 10)),
      totalActividades: acts.length,
      totalUTMecanizada: Math.round(mec * 100) / 100,
      totalUTManual: Math.round(man * 100) / 100,
      totalUT: Math.round(total * 100) / 100,
      valorMecanizadoTotal: Math.round(acts.reduce((s, a) => s + (a.valorMecanizado ?? 0), 0) * 100) / 100,
      gradoMecanizacion: grado,
      gradoMecanizacionPct: grado == null ? null : Math.round(grado * 10000) / 100,
    };
  }

  /**
   * RF-BAL-12: consolidación del balance anual — un registro resumen por
   * cada UEB del año + total de la entidad, para el tablero de indicadores.
   */
  async consolidatedByYear(year: string): Promise<{ year: string; uebs: MechanizationSummary[]; total: MechanizationSummary }> {
    const y = String(parseInt(year, 10));
    const reports = await this.repo.find({ where: { year: y } });
    const byUeb = new Map<string, BalanceMechanization[]>();
    for (const b of reports) {
      const k = b.entityCode ?? '(sin UEB)';
      byUeb.set(k, [...(byUeb.get(k) ?? []), b]);
    }
    const uebs: MechanizationSummary[] = [];
    for (const [k, list] of byUeb.entries()) {
      const acts = list.flatMap((b) => BalanceMechanizationService.normalizeActivities(b.activities ?? []));
      const mec = acts.reduce((s, a) => s + a.utMecanizada, 0);
      const man = acts.reduce((s, a) => s + a.utManual, 0);
      const total = mec + man;
      const grado = total > 0 ? Math.round((mec / total) * 10000) / 10000 : null;
      uebs.push({
        balanceId: list.length === 1 ? list[0].id : null as any,
        entityCode: k,
        year: y,
        totalActividades: acts.length,
        totalUTMecanizada: Math.round(mec * 100) / 100,
        totalUTManual: Math.round(man * 100) / 100,
        totalUT: Math.round(total * 100) / 100,
        valorMecanizadoTotal: Math.round(acts.reduce((s, a) => s + (a.valorMecanizado ?? 0), 0) * 100) / 100,
        gradoMecanizacion: grado,
        gradoMecanizacionPct: grado == null ? null : Math.round(grado * 10000) / 100,
      });
    }
    const acts = reports.flatMap((b) => BalanceMechanizationService.normalizeActivities(b.activities ?? []));
    const mec = acts.reduce((s, a) => s + a.utMecanizada, 0);
    const man = acts.reduce((s, a) => s + a.utManual, 0);
    const total = mec + man;
    const grado = total > 0 ? Math.round((mec / total) * 10000) / 10000 : null;
    const tot: MechanizationSummary = {
      balanceId: null as any,
      entityCode: 'TOTAL',
      year: y,
      totalActividades: acts.length,
      totalUTMecanizada: Math.round(mec * 100) / 100,
      totalUTManual: Math.round(man * 100) / 100,
      totalUT: Math.round(total * 100) / 100,
      valorMecanizadoTotal: Math.round(acts.reduce((s, a) => s + (a.valorMecanizado ?? 0), 0) * 100) / 100,
      gradoMecanizacion: grado,
      gradoMecanizacionPct: grado == null ? null : Math.round(grado * 10000) / 100,
    };
    return { year: y, uebs, total: tot };
  }
}
