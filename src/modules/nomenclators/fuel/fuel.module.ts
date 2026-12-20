import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Fuel } from './fuel.entity';
import { FuelService } from './fuel.service';
import { FuelResolver } from './fuel.resolver';
import { FuelTypeModule } from '../../nomenclators/fuel-type/fuel-type.module';

@Module({
  imports: [TypeOrmModule.forFeature([Fuel]), FuelTypeModule],
  providers: [FuelService, FuelResolver, FuelTypeModule],
  exports: [FuelService],
})
export class FuelModule {}
