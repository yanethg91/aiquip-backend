import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CapitalCostRule } from './capital-cost-rule.entity';
import { CapitalCostRuleService } from './capital-cost-rule.service';
import { CapitalCostRuleResolver } from './capital-cost-rule.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([CapitalCostRule])],
  providers: [CapitalCostRuleService, CapitalCostRuleResolver],
  exports: [CapitalCostRuleService],
})
export class CapitalCostRuleModule {}
