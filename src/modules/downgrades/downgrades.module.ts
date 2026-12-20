import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TechnicalDowngradeRequest } from './technical-downgrade/technical-downgrade.entity';
import { TechnicalDowngradeService } from './technical-downgrade/technical-downgrade.service';
import { TransferDowngradeRequest } from './transfer-downgrade/transfer-downgrade.entity';
import { TransferDowngradeService } from './transfer-downgrade/transfer-downgrade.service';
import { DowngradeResolver } from './downgrades.resolver';
import { WorkflowModule } from '../workflow/workflow.module';
import { LegalPersonModule } from '../legal-person/legal-person.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([TechnicalDowngradeRequest, TransferDowngradeRequest]),
    WorkflowModule,
    LegalPersonModule,
  ],
  providers: [TechnicalDowngradeService, TransferDowngradeService, DowngradeResolver],
  exports: [TechnicalDowngradeService, TransferDowngradeService],
})
export class DowngradesModule {}
