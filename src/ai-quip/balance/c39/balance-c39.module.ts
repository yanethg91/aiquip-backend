import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BalanceC3901 } from './entities/balance-c39-01.entity';
import { BalanceC3902 } from './entities/balance-c39-02.entity';
import { BalanceC3903 } from './entities/balance-c39-03.entity';
import { BalanceC39Service } from './balance-c39.service';
import { BalanceC39Resolver } from './balance-c39.resolver';

@Module({
  imports: [
    TypeOrmModule.forFeature([BalanceC3901, BalanceC3902, BalanceC3903]),
  ],
  providers: [BalanceC39Service, BalanceC39Resolver],
  exports: [BalanceC39Service],
})
export class BalanceC39Module {}
