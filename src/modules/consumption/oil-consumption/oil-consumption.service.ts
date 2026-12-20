import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OilConsumptionRange, OilConsumptionTable, CreateOilConsumptionRangeInput } from './oil-consumption.entity';

@Injectable()
export class OilConsumptionService {
  constructor(
    @InjectRepository(OilConsumptionTable) private readonly tableRepo: Repository<OilConsumptionTable>,
    @InjectRepository(OilConsumptionRange) private readonly rangeRepo: Repository<OilConsumptionRange>,
  ) {}

  async getTables(): Promise<OilConsumptionTable[]> {
    const tables = await this.tableRepo.find({ relations: ['ranges'] });
    for (const t of tables) {
      t.ranges = await this.rangeRepo.find({ where: { oilConsumptionTable: { id: t.id } } });
    }
    return tables;
  }

  async createRange(input: CreateOilConsumptionRangeInput): Promise<OilConsumptionRange> {
    const { oilConsumptionTableId, ...rest } = input;
    const entity: any = { ...rest };
    if (oilConsumptionTableId) entity.oilConsumptionTable = { id: oilConsumptionTableId };
    return this.rangeRepo.save(this.rangeRepo.create(entity) as any);
  }

  async updateRange(input: any): Promise<OilConsumptionRange> {
    const { id, oilConsumptionTableId, ...rest } = input;
    await this.rangeRepo.update(id, rest);
    return this.rangeRepo.findOne({ where: { id } });
  }

  async removeRange(id: string): Promise<boolean> {
    await this.rangeRepo.delete(id);
    return true;
  }
}
