import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Equipment } from '../../equipment/equipment.entity';
import { KmRecord } from '../km-record/km-record.entity';
import { WorkOrderC32A } from '../work-order-c32a/work-order-c32-a.entity';
import { ProductionC33 } from '../production-c33/production-c33.entity';
import { Mtp9 } from '../mtp9/mtp9.entity';
import { Mtp6 } from '../mtp6/mtp6.entity';
import { ExpAnalysisService } from './exp-analysis.service';
import { ExpAnalysisResolver } from './exp-analysis.resolver';
import { Mtp9Module } from '../mtp9/mtp9.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Equipment, KmRecord, WorkOrderC32A, ProductionC33, Mtp9, Mtp6]),
    Mtp9Module,
  ],
  providers: [ExpAnalysisService, ExpAnalysisResolver],
  exports: [ExpAnalysisService],
})
export class ExpAnalysisModule {}
