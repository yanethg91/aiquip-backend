import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { UtilizationC34 } from './utilization-c34.entity';
import { FheEquipoRow } from './fhe.types';

/**
 * RF-EXP-04/05: servicio del C-34 con FHE diario/mensual y acumulado como
 * campos calculados consultables (nunca almacenados).
 *
 * Convención de payload (compatibilidad hacia atrás): data.utilizacion =
 * [{ equipo, fhb, ftr, coef? }] — los registros antiguos sin coef siguen
 * aceptándose; si coef está presente se valida que sea 0..1.
 */
@Injectable()
export class UtilizationC34Service extends PaginatedCrudService<UtilizationC34> {
  constructor(@InjectRepository(UtilizationC34) repo: Repository<UtilizationC34>) {
    super(repo, 'utilizationC34');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }

  private static validarResultados(data: any): void {
    if (!data || typeof data !== 'object') return;
    const rows = data.utilizacion ?? data.utilization ?? [];
    if (!Array.isArray(rows)) return;
    for (const r of rows) {
      const coef = r?.coef ?? r?.fhe ?? null;
      if (coef != null && (isNaN(Number(coef)) || Number(coef) < 0 || Number(coef) > 1)) {
        throw new Error(`coef/FHE de "${r?.equipo ?? '?'}" debe estar entre 0 y 1`);
      }
      const fhb = r?.fhb ?? null;
      const ftr = r?.ftr ?? null;
      if (fhb != null && Number(fhb) < 0) throw new Error('fhb debe ser >= 0');
      if (ftr != null && Number(ftr) < 0) throw new Error('ftr debe ser >= 0');
    }
  }

  async createWithValidation(input: any): Promise<UtilizationC34> {
    UtilizationC34Service.validarResultados(input?.data);
    return this.create(input);
  }

  async updateWithValidation(input: any): Promise<UtilizationC34> {
    UtilizationC34Service.validarResultados(input?.data);
    return this.update(input);
  }

  /**
   * FHE por equipo del mes y acumulado del año (criterio: campos calculados
   * consultables). month opcional: si no se pasa, devuelve el último mes con datos.
   */
  async fheEquipos(year: string, month?: string): Promise<FheEquipoRow[]> {
    const y = String(parseInt(year, 10));
    const records = await this.repo
      .createQueryBuilder('utilizationC34')
      .where('utilizationC34.year = :year', { year: y })
      .orderBy('utilizationC34.month', 'ASC')
      .getMany();

    // Agregar por equipo a través de los meses
    const agg = new Map<string, Map<string, { fhb: number; ftr: number }>>();
    for (const rec of records) {
      const rows = rec.data?.utilizacion ?? rec.data?.utilization ?? [];
      if (!Array.isArray(rows)) continue;
      const mes = String(parseInt(rec.month ?? '0', 10));
      for (const r of rows) {
        const eq = String(r?.equipo ?? 'sin equipo');
        if (!agg.has(eq)) agg.set(eq, new Map());
        const byMonth = agg.get(eq);
        const cur = byMonth.get(mes) ?? { fhb: 0, ftr: 0 };
        cur.fhb += Number(r?.fhb ?? 0) || 0;
        cur.ftr += Number(r?.ftr ?? 0) || 0;
        byMonth.set(mes, cur);
      }
    }

    const mesConsulta = month != null ? String(parseInt(month, 10)) : null;
    const out: FheEquipoRow[] = [];
    for (const [equipo, byMonth] of agg.entries()) {
      const meses = [...byMonth.keys()].sort((a, b) => Number(a) - Number(b));
      const mesFinal = mesConsulta && byMonth.has(mesConsulta) ? mesConsulta : meses[meses.length - 1];
      if (!mesFinal) continue;
      let fhbAcum = 0;
      let ftrAcum = 0;
      for (const m of meses) {
        const { fhb, ftr } = byMonth.get(m);
        fhbAcum += fhb;
        ftrAcum += ftr;
        if (m === mesFinal) {
          out.push({
            equipo,
            year: y,
            month: m,
            fhbMes: fhb,
            ftrMes: ftr,
            fheMes: fhb > 0 ? Math.round((ftr / fhb) * 10000) / 10000 : null,
            fheAcumulado: null as any,
            ftrAcumulado: ftrAcum,
            fhbAcumulado: fhbAcum,
          });
          const row = out[out.length - 1];
          row.fheAcumulado = row.fhbAcumulado > 0 ? Math.round((row.ftrAcumulado / row.fhbAcumulado) * 10000) / 10000 : null;
        }
      }
    }
    return out.sort((a, b) => a.equipo.localeCompare(b.equipo));
  }
}
