import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Equipment } from './equipment.entity';
import { EquipmentEngine } from './equipment-engine.entity';
import { EquipmentBattery } from './equipment-battery.entity';
import { EquipmentWheel } from './equipment-wheel.entity';
import { EquipmentService } from './equipment.service';
import { EquipmentResolver } from './equipment.resolver';
import { DepreciationModule } from '../depreciation/depreciation.module';
import { AuditLog } from '../infra/audit-log/audit-log.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Equipment, EquipmentEngine, EquipmentBattery, EquipmentWheel, AuditLog]),
    forwardRef(() => DepreciationModule),
  ],
  providers: [EquipmentService, EquipmentResolver],
  exports: [EquipmentService],
})
export class EquipmentModule {}
