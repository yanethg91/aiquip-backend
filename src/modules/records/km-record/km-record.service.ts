import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { KmAcumuladoMes, KmRecord, KmTransportC33 } from './km-record.entity';

/**
 * RF-EXP-12: registro diario de km recorridos y acumulado mensual.
 *
 * Reglas de negocio:
 *  - kmDia >= 0 (validación en create/update).
 *  - year/month se derivan de la fecha del registro (normalización).
 *  - El acumulado mensual NO se almacena: siempre se recalcula como
 *    SUM(kmDia) del mes -> consistencia garantizada por query.
 */
@Injectable()
export class KmRecordService extends PaginatedCrudService<KmRecord> {
  constructor(@InjectRepository(KmRecord) repo: Repository<KmRecord>) {
    super(repo, 'kmRecord');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }

  private static isoDate(date: string): { iso: string; year: string; month: string } | null {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
    const [y, m] = date.split('-');
    return { iso: date, year: y, month: String(parseInt(m, 10)) };
  }

  private assertValid(input: { date: string; kmDia: number }) {
    if (!input.date || !KmRecordService.isoDate(input.date)) {
      throw new Error('date inválida: se espera formato ISO yyyy-mm-dd');
    }
    if (input.kmDia == null || isNaN(input.kmDia) || input.kmDia < 0) {
      throw new Error('kmDia debe ser >= 0');
    }
  }

  async createWithValidation(input: Partial<KmRecord> & { date: string; kmDia: number }): Promise<KmRecord> {
    this.assertValid(input);
    const { iso, year, month } = KmRecordService.isoDate(input.date);
    return this.create({ ...input, kmDia: Number(input.kmDia), date: iso, year, month });
  }

  async updateWithValidation(input: any): Promise<KmRecord> {
    const existing = await this.findOneById(input.id);
    if (!existing) throw new Error('Registro de km no encontrado');
    const merged = {
      date: input.date ?? existing.date,
      kmDia: input.kmDia ?? existing.kmDia,
    };
    this.assertValid(merged);
    const patch: Record<string, any> = { ...input };
    if (input.date) {
      const { iso, year, month } = KmRecordService.isoDate(input.date);
      Object.assign(patch, { date: iso, year, month });
    }
    return this.update(patch);
  }

  /** Registros de un equipo, opcionalmente filtrados por año y mes. */
  async byEquipment(equipmentId: string, year?: string, month?: string): Promise<KmRecord[]> {
    const qb = this.repo
      .createQueryBuilder('kmRecord')
      .where('kmRecord.equipmentId = :eq', { eq: equipmentId })
      .orderBy('kmRecord.date', 'ASC');
    if (year) qb.andWhere('kmRecord.year = :year', { year: String(parseInt(year, 10)) });
    if (month) qb.andWhere('kmRecord.month = :month', { month: String(parseInt(month, 10)) });
    return qb.getMany();
  }

  /**
   * RF-EXP-12: acumulado del mes por equipo, recalculado como SUM(kmDia).
   * Criterio de aceptación: acumulado mensual consistente (recalculable por query).
   */
  async acumuladoMes(equipmentId: string, year: string, month: string): Promise<KmAcumuladoMes> {
    const rows = await this.byEquipment(equipmentId, year, month);
    const kmAcumuladoMes = rows.reduce((acc, r) => acc + (Number(r.kmDia) || 0), 0);
    return {
      equipmentId,
      year: String(parseInt(year, 10)),
      month: String(parseInt(month, 10)),
      kmAcumuladoMes: Math.round(kmAcumuladoMes * 100) / 100,
      diasRegistrados: rows.length,
    };
  }

  /**
   * RF-EXP-12: agregado de transporte por equipo para el C-33
   * (producción de transporte = SUM(viajes x capacidad)).
   */
  async transportC33(year: string, month: string): Promise<KmTransportC33[]> {
    const rows = await this.repo
      .createQueryBuilder('kmRecord')
      .where('kmRecord.year = :year', { year: String(parseInt(year, 10)) })
      .andWhere('kmRecord.month = :month', { month: String(parseInt(month, 10)) })
      .andWhere('kmRecord.tripCount IS NOT NULL')
      .getMany();
    const byEquipment = new Map<string, { viajes: number; km: number; produccion: number }>();
    for (const r of rows) {
      const agg = byEquipment.get(r.equipmentId) ?? { viajes: 0, km: 0, produccion: 0 };
      agg.viajes += Number(r.tripCount) || 0;
      agg.km += Number(r.kmDia) || 0;
      agg.produccion += (Number(r.tripCount) || 0) * (Number(r.capacityTons) || 0);
      byEquipment.set(r.equipmentId, agg);
    }
    return [...byEquipment.entries()].map(([equipmentId, agg]) => ({
      equipmentId,
      year: String(parseInt(year, 10)),
      month: String(parseInt(month, 10)),
      totalViajes: Math.round(agg.viajes * 100) / 100,
      totalKm: Math.round(agg.km * 100) / 100,
      produccionT: Math.round(agg.produccion * 100) / 100,
    }));
  }
}
