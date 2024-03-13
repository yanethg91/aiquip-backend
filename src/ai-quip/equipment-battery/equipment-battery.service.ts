import { CrudServiceBase } from '@ai-package/nest-common';
import { Inject, Injectable } from '@nestjs/common';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { DataSource, EntityManager } from 'typeorm';
import { Equipment } from '../equipment/entities/equipment.entity';
import { CreateEquipmentBatteryInput } from './dto/create-equipment-battery.input';
import { EquipmentBattery } from './entities/equipment-battery.entity';

@Injectable()
export class EquipmentBatteryService extends CrudServiceBase<EquipmentBattery> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(EquipmentBattery));
  }

  async create(
    createEquipmentBatteryInput: CreateEquipmentBatteryInput,
    equipmentId: Equipment,
    transaction?: EntityManager,
  ): Promise<void> {
    await (transaction ? transaction : this.connection)
      .getRepository(EquipmentBattery)
      .save({
        ...createEquipmentBatteryInput,
        equipment: equipmentId,
      });
  }

  async findAll() {
    return await this.connection.getRepository(EquipmentBattery).find();
  }

  async remove(batteries: string[]) {
    return await this.connection
      .getRepository(EquipmentBattery)
      .delete(batteries);
  }
}
