import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EquipmentType } from './equipment-type.entity';
import { EquipmentTypeService } from './equipment-type.service';
import { EquipmentTypeResolver } from './equipment-type.resolver';
import { EquipmentGroupModule } from '../../nomenclators/equipment-group/equipment-group.module';

@Module({
  imports: [TypeOrmModule.forFeature([EquipmentType]), EquipmentGroupModule],
  providers: [EquipmentTypeService, EquipmentTypeResolver, EquipmentGroupModule],
  exports: [EquipmentTypeService],
})
export class EquipmentTypeModule {}
