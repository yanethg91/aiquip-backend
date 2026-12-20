import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EquipmentGroup } from './equipment-group.entity';
import { EquipmentGroupService } from './equipment-group.service';
import { EquipmentGroupResolver } from './equipment-group.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([EquipmentGroup])],
  providers: [EquipmentGroupService, EquipmentGroupResolver],
  exports: [EquipmentGroupService],
})
export class EquipmentGroupModule {}
