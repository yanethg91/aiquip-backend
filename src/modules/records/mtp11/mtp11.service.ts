import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Mtp11 } from './mtp11.entity';

/**
 * RF-MNT-14: combustible diario de la libreta (MTP-11) como campos tipados.
 *
 * Convención de payload (compatibilidad hacia atrás): data.combustible =
 * { fecha, litros, tipoCombustible? } junto a data.bitacora del día.
 * Registros antiguos sin data.combustible siguen aceptándose.
 */
@Injectable()
export class Mtp11Service extends PaginatedCrudService<Mtp11> {
  constructor(@InjectRepository(Mtp11) repo: Repository<Mtp11>) {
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
