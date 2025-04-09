import { Module } from '@nestjs/common';
import { WorkflowStatusService } from './workflow-status.service';
import { WorkflowStatusResolver } from './workflow-status.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WorkflowStatus } from './entities/workflow-status.entity';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';

@Module({
  providers: [WorkflowStatusResolver, WorkflowStatusService],
  imports: [DataSourceConnection, TypeOrmModule.forFeature([WorkflowStatus])],
})
export class WorkflowStatusModule {}
