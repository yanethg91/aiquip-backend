import { CrudServiceBase } from '@ai-package/nest-common';
import { Inject, Injectable } from '@nestjs/common';
import { Equipment } from '../../../ai-quip/equipment/entities/equipment.entity';
import { DATA_CONNECTION } from '../../../config/type-orm/datasource.module';
import { DataSource, EntityManager } from 'typeorm';
import { CreateEquipmentEngineInput } from './dto/create-equipment-engine.input';
import { EquipmentEngine } from './entities/equipment-engine.entity';

@Injectable()
export class EquipmentEngineService extends CrudServiceBase<EquipmentEngine> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(EquipmentEngine));
  }

  async create(
    createEquipmentEngineInput: CreateEquipmentEngineInput,
    equipment: Equipment,
    transaction?: EntityManager,
  ): Promise<void> {
    await (transaction ? transaction : this.connection)
      .getRepository(EquipmentEngine)
      .save({
        ...createEquipmentEngineInput,
        equipment: equipment,
      });
  }

  async findAll() {
    return await this.connection.getRepository(EquipmentEngine).find();
  }

  async remove(id: string[], transaction: EntityManager) {
    await (transaction ? transaction : this.connection)
      .getRepository(EquipmentEngine)
      .delete(id);
  }
}
