import { Module } from '@nestjs/common';
import { EquipmentStandardService } from './equipment-standard.service';
import { EquipmentStandardResolver } from './equipment-standard.resolver';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EquipmentStandard } from './entities/equipment-standard.entity';
import { Equipment } from '../equipment/entities/equipment.entity';
import { EquipmentService } from '../equipment/equipment.service';
import { EquipmentStandardProfile } from './mapper/equipment-standard-profile';
import { EquipmentBatteryService } from '../equipment-content/equipment-battery/equipment-battery.service';
import { EquipmentEngineService } from '../equipment-content/equipment-engine/equipment-engine.service';
import { EquipmentWheelService } from '../equipment-content/equipment-wheel/equipment-wheel.service';
import { LegalPersonService } from '../legal-person/legal-person.service';
import { StructureService } from '../structure/structure.service';
import { LegalPerson } from '../legal-person/entities/legal-person.entity';
import { Structure } from '../structure/entities/structure.entity';
import { Uom } from '../uom/entities/uom.entity';
import { UomService } from '../uom/uom.service';

@Module({
  imports: [
    DataSourceConnection,
    TypeOrmModule.forFeature([
      EquipmentStandard,
      Equipment,
      LegalPerson,
      Structure,
      Uom,
    ]),
  ],
  providers: [
    EquipmentStandardResolver,
    EquipmentStandardService,
    EquipmentStandardProfile,
    EquipmentService,
    EquipmentWheelService,
    EquipmentEngineService,
    EquipmentBatteryService,
    LegalPersonService,
    StructureService,
    UomService,
  ],
})
export class EquipmentStandardModule {}
