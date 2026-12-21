import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InvDepreciation } from './entities/inv-depreciation.entity';
import { InvDepreciationService } from './inv-depreciation.service';
import { InvDepreciationResolver } from './inv-depreciation.resolver';
import { InvTransfer } from './entities/inv-transfer.entity';
import { InvDecommissioningTransferRequest } from './entities/inv-decommissioning-transfer-request.entity';
import { InvTechnicalSheet } from './entities/inv-technical-sheet.entity';
import { InvComponent } from './entities/inv-component.entity';
import { InvOperatorAssignment } from './entities/inv-operator-assignment.entity';
import { InvWeeklyParalysis } from './entities/inv-weekly-paralysis.entity';
import { InvEquipment } from './entities/inv-equipment.entity';
import { InvDecommissioningDocument } from './entities/inv-decommissioning-document.entity';
import { InvDecommissioningRequest } from './entities/inv-decommissioning-request.entity';

@Module({
  imports: [TypeOrmModule.forFeature([InvDepreciation, InvDecommissioningRequest, InvDecommissioningDocument, InvEquipment, InvWeeklyParalysis, InvOperatorAssignment, InvComponent, InvTechnicalSheet, InvDecommissioningTransferRequest, InvTransfer])],
  providers: [InvDepreciationService, InvDepreciationResolver],
  exports: [InvDepreciationService],
})
export class InvDepreciationModule {}
