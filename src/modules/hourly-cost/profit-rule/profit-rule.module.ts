import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProfitRule } from './profit-rule.entity';
import { ProfitRuleService } from './profit-rule.service';
import { ProfitRuleResolver } from './profit-rule.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([ProfitRule])],
  providers: [ProfitRuleService, ProfitRuleResolver],
  exports: [ProfitRuleService],
})
export class ProfitRuleModule {}
