import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BalanceFreezeModule } from '../balance-calculations/balance-freeze.module';
import { BalanceModel1 } from './balance-model1.entity';
import { BalanceModel1Service } from './balance-model1.service';
import { BalanceModel1Resolver } from './balance-model1.resolver';

@Module({
  imports: [BalanceFreezeModule, TypeOrmModule.forFeature([BalanceModel1])],
  providers: [BalanceModel1Service, BalanceModel1Resolver],
  exports: [BalanceModel1Service],
})
export class BalanceModel1Module {}
