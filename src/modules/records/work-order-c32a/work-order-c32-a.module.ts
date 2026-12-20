import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WorkOrderC32A } from './work-order-c32-a.entity';
import { WorkOrderC32AService } from './work-order-c32-a.service';
import { WorkOrderC32AResolver } from './work-order-c32-a.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([WorkOrderC32A])],
  providers: [WorkOrderC32AService, WorkOrderC32AResolver],
  exports: [WorkOrderC32AService],
})
export class WorkOrderC32AModule {}
