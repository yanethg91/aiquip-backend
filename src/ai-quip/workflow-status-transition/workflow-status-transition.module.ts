import { Module } from '@nestjs/common';
import { WorkflowStatusTransitionService } from './workflow-status-transition.service';
import { WorkflowStatusTransitionResolver } from './workflow-status-transition.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WorkflowStatusTransition } from './entities/workflow-status-transition.entity';
import { WorkflowStatus } from '../workflow-status/entities/workflow-status.entity';
import { DataSourceConnection } from 'src/config/type-orm/datasource.module';

@Module({
  providers: [
    WorkflowStatusTransitionResolver,
    WorkflowStatusTransitionService,
  ],
  imports: [
    DataSourceConnection,
    TypeOrmModule.forFeature([WorkflowStatusTransition, WorkflowStatus]),
  ],
})
export class WorkflowStatusTransitionModule {}
