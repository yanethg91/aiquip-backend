import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InvEquipment } from './entities/inv-equipment.entity';
import { InvEquipmentService } from './inv-equipment.service';
import { InvEquipmentResolver } from './inv-equipment.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([InvEquipment])],
  providers: [InvEquipmentService, InvEquipmentResolver],
  exports: [InvEquipmentService],
})
export class InvEquipmentModule {}
