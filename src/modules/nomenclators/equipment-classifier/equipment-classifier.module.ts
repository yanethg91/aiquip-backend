import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EquipmentClassifier } from './equipment-classifier.entity';
import { EquipmentClassifierService } from './equipment-classifier.service';
import { EquipmentClassifierResolver } from './equipment-classifier.resolver';
import { CountryModule } from '../country/country.module';
import { BrandModule } from '../brand/brand.module';
import { ModelModule } from '../model/model.module';
import { EquipmentTypeModule } from '../equipment-type/equipment-type.module';
import { MachineryTypeModule } from '../machinery-type/machinery-type.module';
import { EquipmentModule } from '../../equipment/equipment.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([EquipmentClassifier]),
    forwardRef(() => EquipmentModule),
    CountryModule,
    BrandModule,
    ModelModule,
    EquipmentTypeModule,
    MachineryTypeModule,
  ],
  providers: [EquipmentClassifierService, EquipmentClassifierResolver],
  exports: [EquipmentClassifierService],
})
export class EquipmentClassifierModule {}
