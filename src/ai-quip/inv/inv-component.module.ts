import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InvComponent } from './entities/inv-component.entity';
import { InvComponentService } from './inv-component.service';
import { InvComponentResolver } from './inv-component.resolver';
import { InvTransfer } from './entities/inv-transfer.entity';
import { InvDecommissioningTransferRequest } from './entities/inv-decommissioning-transfer-request.entity';
import { InvTechnicalSheet } from './entities/inv-technical-sheet.entity';
import { InvOperatorAssignment } from './entities/inv-operator-assignment.entity';
import { InvWeeklyParalysis } from './entities/inv-weekly-paralysis.entity';
import { InvEquipment } from './entities/inv-equipment.entity';
import { InvDecommissioningDocument } from './entities/inv-decommissioning-document.entity';
import { InvDecommissioningRequest } from './entities/inv-decommissioning-request.entity';
import { InvDepreciation } from './entities/inv-depreciation.entity';

@Module({
  imports: [TypeOrmModule.forFeature([InvComponent, InvDepreciation, InvDecommissioningRequest, InvDecommissioningDocument, InvEquipment, InvWeeklyParalysis, InvOperatorAssignment, InvTechnicalSheet, InvDecommissioningTransferRequest, InvTransfer])],
  providers: [InvComponentService, InvComponentResolver],
  exports: [InvComponentService],
})
export class InvComponentModule {}
