import { Module } from '@nestjs/common';
import { EquipmentClassifierService } from './equipment-classifier.service';
import { EquipmentClassifierResolver } from './equipment-classifier.resolver';
import { EquipmentClassifierProfile } from './mapper/equipment-classifier-profile';
import { EquipmentClassifier } from './entities/equipment-classifier.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';

@Module({
  imports: [
    DataSourceConnection,
    TypeOrmModule.forFeature([EquipmentClassifier]),
  ],
  providers: [
    EquipmentClassifierResolver,
    EquipmentClassifierService,
    EquipmentClassifierProfile,
  ],
})
export class EquipmentClassifierModule {}
