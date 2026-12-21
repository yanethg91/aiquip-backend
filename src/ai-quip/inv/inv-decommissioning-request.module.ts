import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InvDecommissioningRequest } from './entities/inv-decommissioning-request.entity';
import { InvDecommissioningRequestService } from './inv-decommissioning-request.service';
import { InvDecommissioningRequestResolver } from './inv-decommissioning-request.resolver';
import { InvTransfer } from './entities/inv-transfer.entity';
import { InvDecommissioningTransferRequest } from './entities/inv-decommissioning-transfer-request.entity';
import { InvTechnicalSheet } from './entities/inv-technical-sheet.entity';
import { InvComponent } from './entities/inv-component.entity';
import { InvOperatorAssignment } from './entities/inv-operator-assignment.entity';
import { InvWeeklyParalysis } from './entities/inv-weekly-paralysis.entity';
import { InvEquipment } from './entities/inv-equipment.entity';
import { InvDecommissioningDocument } from './entities/inv-decommissioning-document.entity';
import { InvDepreciation } from './entities/inv-depreciation.entity';

@Module({
  imports: [TypeOrmModule.forFeature([InvDecommissioningRequest, InvDepreciation, InvDecommissioningDocument, InvEquipment, InvWeeklyParalysis, InvOperatorAssignment, InvComponent, InvTechnicalSheet, InvDecommissioningTransferRequest, InvTransfer])],
  providers: [
    InvDecommissioningRequestService,
    InvDecommissioningRequestResolver,
  ],
  exports: [InvDecommissioningRequestService],
})
export class InvDecommissioningRequestModule {}
