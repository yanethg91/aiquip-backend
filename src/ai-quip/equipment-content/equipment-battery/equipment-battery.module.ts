import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSourceConnection } from '../../../config/type-orm/datasource.module';
import { EquipmentBattery } from './entities/equipment-battery.entity';
import { EquipmentBatteryService } from './equipment-battery.service';

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([EquipmentBattery])],
  providers: [EquipmentBatteryService],
})
export class EquipmentBatteryModule {}
