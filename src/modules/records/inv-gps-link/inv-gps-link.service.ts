import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { InvGpsLink } from './inv-gps-link.entity';

/**
 * RF-INV-07: servicio de vinculación dedicada equipo ↔ GPS.
 *
 * Reglas de negocio:
 *  - Un GPS (número) solo puede tener UN vínculo activo (dateTo nulo) a la vez.
 *  - Un equipo solo puede tener UN GPS activo a la vez.
 *  - El traslado a otro equipo se modela cerrando el vínculo previo (dateTo)
 *    y creando uno nuevo, dejando historial completo.
 */
@Injectable()
export class InvGpsLinkService extends PaginatedCrudService<InvGpsLink> {
  constructor(@InjectRepository(InvGpsLink) repo: Repository<InvGpsLink>) {
    super(repo, 'invGpsLink');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }

  /** Vínculos activos o históricos por equipo (RF-INV-07). */
  async findByEquipment(equipmentId: string): Promise<InvGpsLink[]> {
    return this.repo.find({
      where: { equipmentId },
      order: { dateFrom: 'DESC' },
    });
  }

  /** Vínculo activo de un equipo (dateTo nulo), si existe. */
  async findActiveByEquipment(equipmentId: string): Promise<InvGpsLink | null> {
    return this.repo.findOne({ where: { equipmentId, dateTo: IsNull() } });
  }

  /** Validación de unicidad: GPS activo en otro equipo o equipo con otro GPS activo. */
  private async assertUniqueActive(input: { equipmentId: string; gpsNumber: string }, excludeLinkId?: string): Promise<void> {
    const conflictGps = await this.repo
      .createQueryBuilder('invGpsLink')
      .where('LOWER(invGpsLink.gpsNumber) = LOWER(:gps)', { gps: input.gpsNumber })
      .andWhere('invGpsLink.dateTo IS NULL')
      .getOne();
    if (conflictGps && conflictGps.id !== excludeLinkId && conflictGps.equipmentId !== input.equipmentId) {
      throw new Error(`El GPS ${input.gpsNumber} ya está vinculado activamente a otro equipo`);
    }
    const conflictEquipment = await this.findActiveByEquipment(input.equipmentId);
    if (conflictEquipment && conflictEquipment.id !== excludeLinkId && conflictEquipment.gpsNumber.toLowerCase() !== input.gpsNumber.toLowerCase()) {
      throw new Error(`El equipo ya tiene un GPS activo (${conflictEquipment.gpsNumber})`);
    }
  }

  async createWithValidation(input: Partial<InvGpsLink>): Promise<InvGpsLink> {
    if (!input.equipmentId) throw new Error('equipmentId es obligatorio');
    if (!input.gpsNumber || !input.gpsNumber.trim()) throw new Error('gpsNumber es obligatorio');
    if (!input.dateFrom) throw new Error('dateFrom es obligatorio');
    await this.assertUniqueActive({ equipmentId: input.equipmentId, gpsNumber: input.gpsNumber });
    return this.create(input);
  }

  async updateWithValidation(input: any): Promise<InvGpsLink> {
    const existing = await this.findOneById(input.id);
    if (!existing) throw new Error('Vínculo GPS no encontrado');
    const merged = {
      equipmentId: input.equipmentId ?? existing.equipmentId,
      gpsNumber: input.gpsNumber ?? existing.gpsNumber,
    };
    await this.assertUniqueActive(merged, existing.id);
    return this.update(input);
  }

  /**
   * Cierre (desvinculación) de un vínculo activo: fija dateTo en la fecha dada.
   * Deja el GPS libre para su traslado a otro equipo conservando el historial.
   */
  async closeLink(id: string, dateTo: string): Promise<InvGpsLink> {
    const existing = await this.findOneById(id);
    if (!existing) throw new Error('Vínculo GPS no encontrado');
    if (existing.dateTo) throw new Error('El vínculo ya está cerrado');
    return this.update({ id, dateTo });
  }
}
