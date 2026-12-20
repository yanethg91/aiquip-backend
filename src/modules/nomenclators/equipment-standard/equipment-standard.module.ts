import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EquipmentStandard } from './equipment-standard.entity';
import { EquipmentStandardService } from './equipment-standard.service';
import { EquipmentStandardResolver } from './equipment-standard.resolver';
import { EquipmentModule } from '../../equipment/equipment.module';

@Module({
  imports: [TypeOrmModule.forFeature([EquipmentStandard]), EquipmentModule],
  providers: [EquipmentStandardService, EquipmentStandardResolver],
  exports: [EquipmentStandardService],
})
export class EquipmentStandardModule {}
