import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InvEquipment } from './entities/inv-equipment.entity';
import { InvEquipmentService } from './inv-equipment.service';
import { InvEquipmentResolver } from './inv-equipment.resolver';
import { InvTransfer } from './entities/inv-transfer.entity';
import { InvDecommissioningTransferRequest } from './entities/inv-decommissioning-transfer-request.entity';
import { InvTechnicalSheet } from './entities/inv-technical-sheet.entity';
import { InvComponent } from './entities/inv-component.entity';
import { InvOperatorAssignment } from './entities/inv-operator-assignment.entity';
import { InvWeeklyParalysis } from './entities/inv-weekly-paralysis.entity';
import { InvDecommissioningDocument } from './entities/inv-decommissioning-document.entity';
import { InvDecommissioningRequest } from './entities/inv-decommissioning-request.entity';
import { InvDepreciation } from './entities/inv-depreciation.entity';

@Module({
  imports: [TypeOrmModule.forFeature([InvEquipment, InvDepreciation, InvDecommissioningRequest, InvDecommissioningDocument, InvWeeklyParalysis, InvOperatorAssignment, InvComponent, InvTechnicalSheet, InvDecommissioningTransferRequest, InvTransfer])],
  providers: [InvEquipmentService, InvEquipmentResolver],
  exports: [InvEquipmentService],
})
export class InvEquipmentModule {}
