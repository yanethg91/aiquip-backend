import { Module } from '@nestjs/common';
import { FuelTypeResolver } from './fuel-type.resolver';
import { FuelTypeService } from './fuel-type.service';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FuelType } from './entities/fuel-type.entity';
import { FuelTypeProfile } from './mapper/fuel-type-profile';

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([FuelType])],
  providers: [FuelTypeResolver, FuelTypeService, FuelTypeProfile],
})
export class FuelTypeModule {}
