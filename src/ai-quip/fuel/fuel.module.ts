import { Module } from '@nestjs/common';
import { FuelResolver } from './fuel.resolver';
import { FuelService } from './fuel.service';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Fuel } from './entities/fuel.entity';
import { FuelProfile } from './mapper/fuel-profile';

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([Fuel])],
  providers: [FuelResolver, FuelService, FuelProfile],
})
export class FuelModule {}
