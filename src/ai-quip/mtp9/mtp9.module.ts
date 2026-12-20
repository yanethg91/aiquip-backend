import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Mtp9MonthlyReport } from './entities/mtp9.entity';
import { Mtp1AnnualPlan } from '../mtp1/entities/mtp1.entity';
import { Mtp6DailyControl } from '../mtp6/entities/mtp6.entity';
import { Mtp10Warning } from '../mtp10/entities/mtp10.entity';
import { Mtp9Service } from './mtp9.service';
import { Mtp9Resolver } from './mtp9.resolver';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Mtp9MonthlyReport,
      Mtp1AnnualPlan,
      Mtp6DailyControl,
      Mtp10Warning,
    ]),
  ],
  providers: [Mtp9Service, Mtp9Resolver],
  exports: [Mtp9Service],
})
export class Mtp9Module {}
