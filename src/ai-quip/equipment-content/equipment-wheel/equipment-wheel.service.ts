import { CrudServiceBase } from '@ai-package/nest-common';
import { Inject, Injectable } from '@nestjs/common';
import { Equipment } from '../../../ai-quip/equipment/entities/equipment.entity';
import { DATA_CONNECTION } from '../../../config/type-orm/datasource.module';
import { DataSource, EntityManager } from 'typeorm';
import { CreateEquipmentWheelInput } from './dto/create-equipment-wheel.input';
import { EquipmentWheel } from './entities/equipment-wheel.entity';

@Injectable()
export class EquipmentWheelService extends CrudServiceBase<EquipmentWheel> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(EquipmentWheel));
  }

  async create(
    createEquipmentEngineInput: CreateEquipmentWheelInput,
    equipment: Equipment,
    transaction?: EntityManager,
  ): Promise<void> {
    await (transaction ? transaction : this.connection)
      .getRepository(EquipmentWheel)
      .save({
        ...createEquipmentEngineInput,
        equipment: equipment,
      });
  }

  async findAll() {
    return await this.connection.getRepository(EquipmentWheel).find();
  }

  async remove(id: string[], transaction: EntityManager) {
    await (transaction ? transaction : this.connection)
      .getRepository(EquipmentWheel)
      .delete(id);
  }
}
