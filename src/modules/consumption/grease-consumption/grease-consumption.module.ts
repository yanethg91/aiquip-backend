import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GreaseConsumption } from './grease-consumption.entity';
import { GreaseConsumptionService } from './grease-consumption.service';
import { GreaseConsumptionResolver } from './grease-consumption.resolver';
import { EquipmentTypeModule } from '../../nomenclators/equipment-type/equipment-type.module';

@Module({
  imports: [TypeOrmModule.forFeature([GreaseConsumption]), EquipmentTypeModule],
  providers: [GreaseConsumptionService, GreaseConsumptionResolver, EquipmentTypeModule],
  exports: [GreaseConsumptionService],
})
export class GreaseConsumptionModule {}
