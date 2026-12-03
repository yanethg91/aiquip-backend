import { Module } from '@nestjs/common';
import { WorkflowStatusService } from './workflow-status.service';
import { WorkflowStatusResolver } from './workflow-status.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WorkflowStatus } from './entities/workflow-status.entity';

import { WorkflowStatusTransition } from '../workflow-status-transition/entities/workflow-status-transition.entity';

@Module({
  providers: [WorkflowStatusResolver, WorkflowStatusService],
  imports: [
    
    TypeOrmModule.forFeature([WorkflowStatus, WorkflowStatusTransition]),
  ],
})
export class WorkflowStatusModule {}
