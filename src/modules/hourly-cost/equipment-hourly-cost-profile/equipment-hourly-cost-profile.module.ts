import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EquipmentHourlyCostProfile, EquipmentHourlyCostProfilePartida } from './equipment-hourly-cost-profile.entity';
import { EquipmentHourlyCostProfileService } from './equipment-hourly-cost-profile.service';
import { EquipmentHourlyCostProfileResolver } from './equipment-hourly-cost-profile.resolver';
import { EquipmentModule } from '../../equipment/equipment.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([EquipmentHourlyCostProfile, EquipmentHourlyCostProfilePartida]),
    EquipmentModule,
  ],
  providers: [EquipmentHourlyCostProfileService, EquipmentHourlyCostProfileResolver],
  exports: [EquipmentHourlyCostProfileService],
})
export class EquipmentHourlyCostProfileModule {}
