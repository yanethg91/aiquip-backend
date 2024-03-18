import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSourceConnection } from 'src/config/type-orm/datasource.module';
import { EquipmentBattery } from '../equipment-content/equipment-battery/entities/equipment-battery.entity';
import { EquipmentBatteryService } from '../equipment-content/equipment-battery/equipment-battery.service';
import { EquipmentEngineService } from '../equipment-content/equipment-engine/equipment-engine.service';
import { EquipmentWheelService } from '../equipment-content/equipment-wheel/equipment-wheel.service';
import { Equipment } from './entities/equipment.entity';
import { EquipmentResolver } from './equipment.resolver';
import { EquipmentService } from './equipment.service';
import { EquipmentProfile } from './mapper/equipment-profile';

@Module({
  imports: [
    DataSourceConnection,
    TypeOrmModule.forFeature([Equipment, EquipmentBattery]),
  ],
  providers: [
    EquipmentResolver,
    EquipmentService,
    EquipmentProfile,
    EquipmentBatteryService,
    EquipmentWheelService,
    EquipmentEngineService,
  ],
})
export class EquipmentModule {}
