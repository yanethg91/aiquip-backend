import { Module } from '@nestjs/common';
import { EquipmentTypeService } from './equipment-type.service';
import { EquipmentTypeResolver } from './equipment-type.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { EquipmentType } from './entities/equipment-type.entity';
import { EquipmentTypeProfile } from './mapper/equipment-type-profile';

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([EquipmentType])],
  providers: [
    EquipmentTypeResolver,
    EquipmentTypeService,
    EquipmentTypeProfile,
  ],
})
export class EquipmentTypeModule {}
