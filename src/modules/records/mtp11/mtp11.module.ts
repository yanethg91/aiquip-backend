import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Mtp11 } from './mtp11.entity';
import { Mtp11Service } from './mtp11.service';
import { Mtp11Resolver } from './mtp11.resolver';
import { Equipment } from '../../equipment/equipment.entity';
import { FuelCostRule } from '../../hourly-cost/fuel-cost-rule/fuel-cost-rule.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Mtp11, Equipment, FuelCostRule])],
  providers: [Mtp11Service, Mtp11Resolver],
  exports: [Mtp11Service],
})
export class Mtp11Module {}
