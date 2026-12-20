import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BalanceModel2 } from './entities/balance-model2.entity';
import { BalanceModel2Service } from './balance-model2.service';
import { BalanceModel2Resolver } from './balance-model2.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([BalanceModel2])],
  providers: [BalanceModel2Service, BalanceModel2Resolver],
  exports: [BalanceModel2Service],
})
export class BalanceModel2Module {}
