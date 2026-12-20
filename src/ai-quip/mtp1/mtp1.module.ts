import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Mtp1AnnualPlan } from './entities/mtp1.entity';
import { Mtp1Service } from './mtp1.service';
import { Mtp1Resolver } from './mtp1.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Mtp1AnnualPlan])],
  providers: [Mtp1Service, Mtp1Resolver],
  exports: [Mtp1Service],
})
export class Mtp1Module {}
