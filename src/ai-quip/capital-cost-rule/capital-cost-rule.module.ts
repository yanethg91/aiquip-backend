import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CapitalCostRule } from './entities/capital-cost-rule.entity';
import { CapitalCostRuleService } from './capital-cost-rule.service';
import { CapitalCostRuleResolver } from './capital-cost-rule.resolver';
import { CapitalCostRuleProfile } from './mapper/capital-cost-rule-profile';

@Module({
  imports: [TypeOrmModule.forFeature([CapitalCostRule])],
  providers: [
    CapitalCostRuleService,
    CapitalCostRuleResolver,
    CapitalCostRuleProfile,
  ],
  exports: [CapitalCostRuleService],
})
export class CapitalCostRuleModule {}
