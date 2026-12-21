import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InvTechnicalSheet } from './entities/inv-technical-sheet.entity';
import { InvTechnicalSheetService } from './inv-technical-sheet.service';
import { InvTechnicalSheetResolver } from './inv-technical-sheet.resolver';
import { InvTransfer } from './entities/inv-transfer.entity';
import { InvDecommissioningTransferRequest } from './entities/inv-decommissioning-transfer-request.entity';
import { InvComponent } from './entities/inv-component.entity';
import { InvOperatorAssignment } from './entities/inv-operator-assignment.entity';
import { InvWeeklyParalysis } from './entities/inv-weekly-paralysis.entity';
import { InvEquipment } from './entities/inv-equipment.entity';
import { InvDecommissioningDocument } from './entities/inv-decommissioning-document.entity';
import { InvDecommissioningRequest } from './entities/inv-decommissioning-request.entity';
import { InvDepreciation } from './entities/inv-depreciation.entity';

@Module({
  imports: [TypeOrmModule.forFeature([InvTechnicalSheet, InvDepreciation, InvDecommissioningRequest, InvDecommissioningDocument, InvEquipment, InvWeeklyParalysis, InvOperatorAssignment, InvComponent, InvDecommissioningTransferRequest, InvTransfer])],
  providers: [InvTechnicalSheetService, InvTechnicalSheetResolver],
  exports: [InvTechnicalSheetService],
})
export class InvTechnicalSheetModule {}
