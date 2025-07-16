import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSourceConnection } from '../../../config/type-orm/datasource.module';
import { EquipmentEngine } from './entities/equipment-engine.entity';
import { EquipmentEngineService } from './equipment-engine.service';

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([EquipmentEngine])],
  providers: [EquipmentEngineService],
})
export class EquipmentEngineModule {}
