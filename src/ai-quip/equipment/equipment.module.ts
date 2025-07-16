import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { EquipmentBattery } from '../equipment-content/equipment-battery/entities/equipment-battery.entity';
import { EquipmentBatteryService } from '../equipment-content/equipment-battery/equipment-battery.service';
import { EquipmentEngineService } from '../equipment-content/equipment-engine/equipment-engine.service';
import { EquipmentWheelService } from '../equipment-content/equipment-wheel/equipment-wheel.service';
import { Equipment } from './entities/equipment.entity';
import { EquipmentResolver } from './equipment.resolver';
import { EquipmentService } from './equipment.service';
import { EquipmentProfile } from './mapper/equipment-profile';
import { LegalPersonService } from '../legal-person/legal-person.service';
import { LegalPerson } from '../legal-person/entities/legal-person.entity';
import { StructureService } from '../structure/structure.service';
import { Structure } from '../structure/entities/structure.entity';

@Module({
  imports: [
    DataSourceConnection,
    TypeOrmModule.forFeature([
      Equipment,
      EquipmentBattery,
      LegalPerson,
      Structure,
    ]),
  ],
  providers: [
    EquipmentResolver,
    EquipmentService,
    EquipmentProfile,
    EquipmentBatteryService,
    EquipmentWheelService,
    EquipmentEngineService,
    LegalPersonService,
    StructureService,
  ],
})
export class EquipmentModule {}
