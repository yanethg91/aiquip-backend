import { Module } from '@nestjs/common';
import { EquipmentService } from './equipment.service';
import { EquipmentResolver } from './equipment.resolver';
import { EquipmentProfile } from './mapper/equipment-profile';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSourceConnection } from 'src/config/type-orm/datasource.module';
import { Equipment } from './entities/equipment.entity';

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([Equipment])],
  providers: [EquipmentResolver, EquipmentService, EquipmentProfile],
})
export class EquipmentModule {}
