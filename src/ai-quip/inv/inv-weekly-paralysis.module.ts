import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InvWeeklyParalysis } from './entities/inv-weekly-paralysis.entity';
import { InvWeeklyParalysisService } from './inv-weekly-paralysis.service';
import { InvWeeklyParalysisResolver } from './inv-weekly-paralysis.resolver';
import { InvTransfer } from './entities/inv-transfer.entity';
import { InvDecommissioningTransferRequest } from './entities/inv-decommissioning-transfer-request.entity';
import { InvTechnicalSheet } from './entities/inv-technical-sheet.entity';
import { InvComponent } from './entities/inv-component.entity';
import { InvOperatorAssignment } from './entities/inv-operator-assignment.entity';
import { InvEquipment } from './entities/inv-equipment.entity';
import { InvDecommissioningDocument } from './entities/inv-decommissioning-document.entity';
import { InvDecommissioningRequest } from './entities/inv-decommissioning-request.entity';
import { InvDepreciation } from './entities/inv-depreciation.entity';

@Module({
  imports: [TypeOrmModule.forFeature([InvWeeklyParalysis, InvDepreciation, InvDecommissioningRequest, InvDecommissioningDocument, InvEquipment, InvOperatorAssignment, InvComponent, InvTechnicalSheet, InvDecommissioningTransferRequest, InvTransfer])],
  providers: [InvWeeklyParalysisService, InvWeeklyParalysisResolver],
  exports: [InvWeeklyParalysisService],
})
export class InvWeeklyParalysisModule {}
