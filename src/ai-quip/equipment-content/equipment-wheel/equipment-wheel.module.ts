import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { EquipmentWheel } from './entities/equipment-wheel.entity';
import { EquipmentWheelService } from './equipment-wheel.service';

@Module({
  imports: [ TypeOrmModule.forFeature([EquipmentWheel])],
  providers: [EquipmentWheelService],
})
export class EquipmentWheelModule {}
