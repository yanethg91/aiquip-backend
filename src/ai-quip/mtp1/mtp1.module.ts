import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Mtp1AnnualPlan } from './entities/mtp1.entity';
import { Mtp1Service } from './mtp1.service';
import { Mtp1Resolver } from './mtp1.resolver';
import { Mtp6DailyControl } from '../mtp6/entities/mtp6.entity';
import { Mtp5Aggregate } from '../mtp5/entities/mtp5.entity';
import { Mtp42Record } from '../mtp4-2/entities/mtp4-2.entity';
import { Mtp12Norm } from '../mtp12/entities/mtp12.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Mtp1AnnualPlan, Mtp12Norm, Mtp42Record, Mtp5Aggregate, Mtp6DailyControl])],
  providers: [Mtp1Service, Mtp1Resolver],
  exports: [Mtp1Service],
})
export class Mtp1Module {}
