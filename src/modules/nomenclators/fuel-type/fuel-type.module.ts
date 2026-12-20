import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FuelType } from './fuel-type.entity';
import { FuelTypeService } from './fuel-type.service';
import { FuelTypeResolver } from './fuel-type.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([FuelType])],
  providers: [FuelTypeService, FuelTypeResolver],
  exports: [FuelTypeService],
})
export class FuelTypeModule {}
