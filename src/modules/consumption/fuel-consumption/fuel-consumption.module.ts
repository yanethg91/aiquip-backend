import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FuelConsumption } from './fuel-consumption.entity';
import { FuelConsumptionService } from './fuel-consumption.service';
import { FuelConsumptionResolver } from './fuel-consumption.resolver';
import { EquipmentTypeModule } from '../../nomenclators/equipment-type/equipment-type.module';

@Module({
  imports: [TypeOrmModule.forFeature([FuelConsumption]), EquipmentTypeModule],
  providers: [FuelConsumptionService, FuelConsumptionResolver, EquipmentTypeModule],
  exports: [FuelConsumptionService],
})
export class FuelConsumptionModule {}
