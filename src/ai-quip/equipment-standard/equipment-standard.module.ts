import { Module } from '@nestjs/common';
import { EquipmentStandardService } from './equipment-standard.service';
import { EquipmentStandardResolver } from './equipment-standard.resolver';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EquipmentStandard } from './entities/equipment-standard.entity';
import { Uom } from '../uom/entities/uom.entity';
import { EquipmentStandardSelectedEquipments } from './entities/equipment-standard-selected-equipments.entity';

@Module({
  imports: [
    DataSourceConnection,
    TypeOrmModule.forFeature([
      EquipmentStandard,
      EquipmentStandardSelectedEquipments,
      Uom,
    ]),
  ],
  providers: [
    EquipmentStandardResolver,
    EquipmentStandardService,
  ],
})
export class EquipmentStandardModule {}
