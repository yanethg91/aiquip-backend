import { Module } from '@nestjs/common';
import { EquipmentTypeService } from './equipment-type.service';
import { EquipmentTypeResolver } from './equipment-type.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';

import { EquipmentType } from './entities/equipment-type.entity';
import { EquipmentTypeProfile } from './mapper/equipment-type-profile';

@Module({
  imports: [ TypeOrmModule.forFeature([EquipmentType])],
  providers: [
    EquipmentTypeResolver,
    EquipmentTypeService,
    EquipmentTypeProfile,
  ],
})
export class EquipmentTypeModule {}
