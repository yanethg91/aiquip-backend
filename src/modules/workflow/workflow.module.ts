import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WorkflowStatus } from './workflow-status/workflow-status.entity';
import { TechLowType } from './tech-low-type/tech-low-type.entity';
import { TransferDowngradeType } from './transfer-downgrade-type/transfer-downgrade-type.entity';
import { RequestForDowngradeState } from './request-downgrade-state/request-downgrade-state.entity';
import { WorkflowStatusTransition } from './workflow-status-transition/workflow-status-transition.entity';
import { WorkflowService } from './workflow-status-transition/workflow.service';
import { WorkflowResolver } from './workflow.resolver';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      WorkflowStatus,
      TechLowType,
      TransferDowngradeType,
      RequestForDowngradeState,
      WorkflowStatusTransition,
    ]),
  ],
  providers: [WorkflowService, WorkflowResolver],
  exports: [WorkflowService],
})
export class WorkflowModule {}
