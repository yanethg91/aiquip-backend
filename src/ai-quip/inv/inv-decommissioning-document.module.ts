import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InvDecommissioningDocument } from './entities/inv-decommissioning-document.entity';
import { InvDecommissioningDocumentService } from './inv-decommissioning-document.service';
import { InvDecommissioningDocumentResolver } from './inv-decommissioning-document.resolver';
import { InvTransfer } from './entities/inv-transfer.entity';
import { InvDecommissioningTransferRequest } from './entities/inv-decommissioning-transfer-request.entity';
import { InvTechnicalSheet } from './entities/inv-technical-sheet.entity';
import { InvComponent } from './entities/inv-component.entity';
import { InvOperatorAssignment } from './entities/inv-operator-assignment.entity';
import { InvWeeklyParalysis } from './entities/inv-weekly-paralysis.entity';
import { InvEquipment } from './entities/inv-equipment.entity';
import { InvDecommissioningRequest } from './entities/inv-decommissioning-request.entity';
import { InvDepreciation } from './entities/inv-depreciation.entity';

@Module({
  imports: [TypeOrmModule.forFeature([InvDecommissioningDocument, InvDepreciation, InvDecommissioningRequest, InvEquipment, InvWeeklyParalysis, InvOperatorAssignment, InvComponent, InvTechnicalSheet, InvDecommissioningTransferRequest, InvTransfer])],
  providers: [
    InvDecommissioningDocumentService,
    InvDecommissioningDocumentResolver,
  ],
  exports: [InvDecommissioningDocumentService],
})
export class InvDecommissioningDocumentModule {}
