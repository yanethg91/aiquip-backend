import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BalanceFreezeModule } from '../balance-calculations/balance-freeze.module';
import { BalanceC39 } from './balance-c39.entity';
import { BalanceC39Service } from './balance-c39.service';
import { BalanceC39Resolver } from './balance-c39.resolver';

@Module({
  imports: [BalanceFreezeModule, TypeOrmModule.forFeature([BalanceC39])],
  providers: [BalanceC39Service, BalanceC39Resolver],
  exports: [BalanceC39Service],
})
export class BalanceC39Module {}
