import { Module } from '@nestjs/common';
import { DepreciationService } from './depreciation.service';
import { DepreciationResolver } from './depreciation.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSourceConnection } from 'src/config/type-orm/datasource.module';
import { Depreciation } from './entities/depreciation.entity';
import { DepreciationProfile } from './mapper/depreciation-profile';
import { EquipmentService } from '../equipment/equipment.service';
import { EquipmentWheelService } from '../equipment-content/equipment-wheel/equipment-wheel.service';
import { EquipmentEngineService } from '../equipment-content/equipment-engine/equipment-engine.service';
import { EquipmentBatteryService } from '../equipment-content/equipment-battery/equipment-battery.service';

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([Depreciation])],
  providers: [
    DepreciationResolver,
    DepreciationService,
    DepreciationProfile,
    EquipmentService,
    EquipmentWheelService,
    EquipmentEngineService,
    EquipmentBatteryService,
  ],
})
export class DepreciationModule {}
