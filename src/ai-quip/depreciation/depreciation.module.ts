import { Module } from '@nestjs/common';
import { DepreciationService } from './depreciation.service';
import { DepreciationResolver } from './depreciation.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { Depreciation } from './entities/depreciation.entity';
import { DepreciationProfile } from './mapper/depreciation-profile';
import { EquipmentService } from '../equipment/equipment.service';
import { EquipmentWheelService } from '../equipment-content/equipment-wheel/equipment-wheel.service';
import { EquipmentEngineService } from '../equipment-content/equipment-engine/equipment-engine.service';
import { EquipmentBatteryService } from '../equipment-content/equipment-battery/equipment-battery.service';
import { LegalPersonService } from '../legal-person/legal-person.service';
import { StructureService } from '../structure/structure.service';
import { LegalPerson } from '../legal-person/entities/legal-person.entity';
import { Structure } from '../structure/entities/structure.entity';

@Module({
  imports: [
    DataSourceConnection,
    TypeOrmModule.forFeature([Depreciation, LegalPerson, Structure]),
  ],
  providers: [
    DepreciationResolver,
    DepreciationService,
    DepreciationProfile,
    EquipmentService,
    EquipmentWheelService,
    EquipmentEngineService,
    EquipmentBatteryService,
    LegalPersonService,
    StructureService,
  ],
})
export class DepreciationModule {}
