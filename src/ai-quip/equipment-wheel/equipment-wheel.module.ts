import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSourceConnection } from 'src/config/type-orm/datasource.module';
import { EquipmentWheel } from './entities/equipment-wheel.entity';
import { EquipmentWheelService } from './equipment-wheel.service';

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([EquipmentWheel])],
  providers: [EquipmentWheelService],
})
export class EquipmentWheelModule {}
