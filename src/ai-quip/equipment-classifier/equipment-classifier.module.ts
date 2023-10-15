import { Module } from '@nestjs/common';
import { EquipmentClassifierService } from './equipment-classifier.service';
import { EquipmentClassifierResolver } from './equipment-classifier.resolver';

@Module({
  providers: [EquipmentClassifierResolver, EquipmentClassifierService],
})
export class EquipmentClassifierModule {}
