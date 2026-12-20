import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EquipmentHourlyCostProfile } from './entities/equipment-hourly-cost-profile.entity';
import { EquipmentHourlyCostProfilePartida } from './entities/equipment-hourly-cost-profile-partida.entity';
import { EquipmentHourlyCostProfileService } from './equipment-hourly-cost-profile.service';
import { EquipmentHourlyCostProfileResolver } from './equipment-hourly-cost-profile.resolver';
import { EquipmentHourlyCostProfileProfile } from './mapper/equipment-hourly-cost-profile-profile';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      EquipmentHourlyCostProfile,
      EquipmentHourlyCostProfilePartida,
    ]),
  ],
  providers: [
    EquipmentHourlyCostProfileService,
    EquipmentHourlyCostProfileResolver,
    EquipmentHourlyCostProfileProfile,
  ],
  exports: [EquipmentHourlyCostProfileService],
})
export class EquipmentHourlyCostProfileModule {}
