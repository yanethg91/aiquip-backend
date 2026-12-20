import { Module } from '@nestjs/common';
import { WorkOrderC32AService } from './work-order-c32a.service';
import { WorkOrderC32AResolver } from './work-order-c32a.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WorkOrderC32A } from './entities/work-order-c32a.entity';
import { WorkOrderC32AProfile } from './mapper/work-order-c32a-profile';

@Module({
  imports: [TypeOrmModule.forFeature([WorkOrderC32A])],
  providers: [
    WorkOrderC32AResolver,
    WorkOrderC32AService,
    WorkOrderC32AProfile,
  ],
  exports: [WorkOrderC32AService],
})
export class WorkOrderC32AModule {}
