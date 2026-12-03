import { Module } from '@nestjs/common';
import { FuelResolver } from './fuel.resolver';
import { FuelService } from './fuel.service';

import { TypeOrmModule } from '@nestjs/typeorm';
import { Fuel } from './entities/fuel.entity';
import { FuelProfile } from './mapper/fuel-profile';

@Module({
  imports: [ TypeOrmModule.forFeature([Fuel])],
  providers: [FuelResolver, FuelService, FuelProfile],
})
export class FuelModule {}
