import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../common/dto/paginate.dto';
import { Depreciation, CreateDepreciationInput } from './depreciation.entity';

/**
 * Servicio de depreciación con las fórmulas oficiales:
 *  - Tasa anual máxima por clasificación (Resolución 701/2015):
 *      equipos no tecnológicos terrestres: 20 %; maquinarias en general: 6 %.
 *  - DA anual = (Valor adquisición + gastos instalación) × tasa
 *  - DAcum = DA × años desde puesta en explotación (recalculo al cierre)
 *  - VC = Valor inicial + avalúos + RG capitalizadas − DAcum
 *  - VR = Valor de reposición − DAcum
 */
export const MAX_RATES_701_2015 = {
  TERRESTRE_NO_TECNOLOGICO: 0.20,
  MAQUINARIA_GENERAL: 0.06,
};

@Injectable()
export class DepreciationService extends PaginatedCrudService<Depreciation> {
  constructor(@InjectRepository(Depreciation) repo: Repository<Depreciation>) {
    super(repo, 'depreciation');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }

  async findOneByEquipmentId(equipmentId: string): Promise<Depreciation | null> {
    return this.repo.findOne({ where: { equipmentId } });
  }

  /**
   * Recalcula la depreciación del equipo (RF-INV-09).
   * yearsFromStartUp: años transcurridos desde la puesta en explotación.
   */
  async recalculate(equipment: any, yearsFromStartUp: number): Promise<Depreciation> {
    const initialValue = Number(equipment.initialValue ?? equipment.adqValue ?? 0);
    const price = Number(equipment.price ?? 0);
    // Tasa según clasificación: maquinarias 6 %, equipos terrestres 20 %
    const isMachinery = (equipment.classifier?.equipmentType?.name ?? '').toLowerCase().includes('maquin');
    const rate = isMachinery ? MAX_RATES_701_2015.MAQUINARIA_GENERAL : MAX_RATES_701_2015.TERRESTRE_NO_TECNOLOGICO;
    // Valor depreciable = valor de reposición a nuevo × (1 − % residual ≈ 10 %)
    const replacementValue = price > 0 ? price : initialValue;
    const depreciableBase = initialValue > 0 ? initialValue : replacementValue * 0.9;
    const annualDepreciation = depreciableBase * rate;
    const accumulated = Math.min(annualDepreciation * Math.max(yearsFromStartUp, 0), depreciableBase * 0.9);
    const bookValue = depreciableBase - accumulated;
    const residualValue = replacementValue - accumulated;

    let dep = await this.findOneByEquipmentId(equipment.id);
    if (!dep) {
      dep = this.repo.create({ equipmentId: equipment.id });
    }
    dep.initialValue = initialValue;
    dep.rateDepreciation = rate;
    dep.accumulatedDepreciation = accumulated;
    dep.bookValue = bookValue;
    dep.residualValue = residualValue;
    return this.repo.save(dep);
  }

  async createDepreciation(input: CreateDepreciationInput): Promise<boolean> {
    const dep = this.repo.create(input as any);
    await this.repo.save(dep);
    return true;
  }

  async updateDepreciation(input: any): Promise<boolean> {
    const { id, ...rest } = input;
    const existing = await this.repo.findOne({ where: { id } });
    if (!existing) throw new NotFoundException('Depreciation not found');
    await this.repo.update(id, rest);
    return true;
  }
}
