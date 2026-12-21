import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InvOperatorAssignment } from './entities/inv-operator-assignment.entity';
import { InvOperatorAssignmentService } from './inv-operator-assignment.service';
import { InvOperatorAssignmentResolver } from './inv-operator-assignment.resolver';
import { InvTransfer } from './entities/inv-transfer.entity';
import { InvDecommissioningTransferRequest } from './entities/inv-decommissioning-transfer-request.entity';
import { InvTechnicalSheet } from './entities/inv-technical-sheet.entity';
import { InvComponent } from './entities/inv-component.entity';
import { InvWeeklyParalysis } from './entities/inv-weekly-paralysis.entity';
import { InvEquipment } from './entities/inv-equipment.entity';
import { InvDecommissioningDocument } from './entities/inv-decommissioning-document.entity';
import { InvDecommissioningRequest } from './entities/inv-decommissioning-request.entity';
import { InvDepreciation } from './entities/inv-depreciation.entity';

@Module({
  imports: [TypeOrmModule.forFeature([InvOperatorAssignment, InvDepreciation, InvDecommissioningRequest, InvDecommissioningDocument, InvEquipment, InvWeeklyParalysis, InvComponent, InvTechnicalSheet, InvDecommissioningTransferRequest, InvTransfer])],
  providers: [InvOperatorAssignmentService, InvOperatorAssignmentResolver],
  exports: [InvOperatorAssignmentService],
})
export class InvOperatorAssignmentModule {}
