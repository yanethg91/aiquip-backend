import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BalanceModel1 } from './entities/balance-model1.entity';
import { BalanceModel1Service } from './balance-model1.service';
import { BalanceModel1Resolver } from './balance-model1.resolver';
import { Equipment } from '../../equipment/entities/equipment.entity';

@Module({
  imports: [TypeOrmModule.forFeature([BalanceModel1, Equipment])],
  providers: [BalanceModel1Service, BalanceModel1Resolver],
  exports: [BalanceModel1Service],
})
export class BalanceModel1Module {}
