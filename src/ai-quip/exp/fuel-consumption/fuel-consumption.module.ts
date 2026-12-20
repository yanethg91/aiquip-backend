import { Module } from '@nestjs/common';
import { FuelConsumptionService } from './fuel-consumption.service';
import { FuelConsumptionResolver } from './fuel-consumption.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FuelConsumption } from './entities/fuel-consumption.entity';
import { FuelConsumptionProfile } from './mapper/fuel-consumption-profile';

@Module({
  imports: [TypeOrmModule.forFeature([FuelConsumption])],
  providers: [
    FuelConsumptionResolver,
    FuelConsumptionService,
    FuelConsumptionProfile,
  ],
  exports: [FuelConsumptionService],
})
export class FuelConsumptionModule {}
