import { Module } from '@nestjs/common';
import { EquipmentClassifierService } from './equipment-classifier.service';
import { EquipmentClassifierResolver } from './equipment-classifier.resolver';
import { EquipmentClassifierProfile } from './mapper/equipment-classifier-profile';
import { EquipmentClassifier } from './entities/equipment-classifier.entity';
import { TypeOrmModule } from '@nestjs/typeorm';


@Module({
  imports: [
    
    TypeOrmModule.forFeature([EquipmentClassifier]),
  ],
  providers: [
    EquipmentClassifierResolver,
    EquipmentClassifierService,
    EquipmentClassifierProfile,
  ],
})
export class EquipmentClassifierModule {}
