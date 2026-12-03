import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProfitRule } from './entities/profit-rule.entity';
import { ProfitRuleService } from './profit-rule.service';
import { ProfitRuleResolver } from './profit-rule.resolver';
import { ProfitRuleProfile } from './mapper/profit-rule-profile';

@Module({
  imports: [TypeOrmModule.forFeature([ProfitRule])],
  providers: [ProfitRuleService, ProfitRuleResolver, ProfitRuleProfile],
  exports: [ProfitRuleService],
})
export class ProfitRuleModule {}
