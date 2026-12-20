import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { EquipmentStandard } from './equipment-standard.entity';

@Injectable()
export class EquipmentStandardService extends PaginatedCrudService<EquipmentStandard> {
  constructor(@InjectRepository(EquipmentStandard) repo: Repository<EquipmentStandard>) {
    super(repo, 'equipmentStandard');
  }

  async findPaginated(dto?: PaginateDTO) {
    const res = await this.findAllPagination(dto);
    for (const item of res.items) {
      item.selectedEquipments = await this.getEquipments(item.id);
    }
    return res;
  }

  private async getEquipments(standardId: string) {
    const rows = await this.repo
      .createQueryBuilder('equipmentStandard')
      .relation(EquipmentStandard, 'selectedEquipments')
      .of(standardId)
      .loadMany();
    return rows ?? [];
  }

  async findOneById(id: string) {
    const found = await this.repo.findOne({ where: { id }, relations: ['uom'] });
    if (found) found.selectedEquipments = await this.getEquipments(id);
    return found;
  }

  async findByIds(ids: string[]) {
    return this.repo.find({ where: { id: In(ids) }, relations: ['uom'] });
  }

  async existsByCode(code: string, excludedId?: string): Promise<boolean> {
    const qb = this.repo.createQueryBuilder('equipmentStandard').where('equipmentStandard.code = :code', { code });
    if (excludedId) qb.andWhere('equipmentStandard.id != :excludedId', { excludedId });
    return (await qb.getCount()) > 0;
  }

  async findOneByOperationDescription(operationDescription: string) {
    return this.repo.findOne({ where: { operationDescription }, relations: ['uom'] });
  }

  async createStandard(input: any) {
    const { uomId, selectedEquipments, ...rest } = input;
    const entity: any = { ...rest };
    if (uomId) entity.uomId = uomId;
    const saved = await this.repo.save(this.repo.create(entity));
    if (selectedEquipments?.length) {
      await this.repo
        .createQueryBuilder()
        .relation(EquipmentStandard, 'selectedEquipments')
        .of(saved.id)
        .add(selectedEquipments);
    }
    return true;
  }

  async updateStandard(input: any) {
    const { id, uomId, selectedEquipments, ...rest } = input;
    const update: any = { ...rest };
    if (uomId) update.uomId = uomId;
    await this.repo.update(id, update);
    if (selectedEquipments) {
      const current = (await this.getEquipments(id)).map((e: any) => e.id);
      await this.repo
        .createQueryBuilder()
        .relation(EquipmentStandard, 'selectedEquipments')
        .of(id)
        .addAndRemove(selectedEquipments, current);
    }
    return true;
  }
}
