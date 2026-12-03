import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { EquipmentBattery } from './entities/equipment-battery.entity';
import { EquipmentBatteryService } from './equipment-battery.service';

@Module({
  imports: [ TypeOrmModule.forFeature([EquipmentBattery])],
  providers: [EquipmentBatteryService],
})
export class EquipmentBatteryModule {}
