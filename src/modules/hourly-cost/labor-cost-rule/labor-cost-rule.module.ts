import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LaborCostRule } from './labor-cost-rule.entity';
import { LaborCostRuleService } from './labor-cost-rule.service';
import { LaborCostRuleResolver } from './labor-cost-rule.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([LaborCostRule])],
  providers: [LaborCostRuleService, LaborCostRuleResolver],
  exports: [LaborCostRuleService],
})
export class LaborCostRuleModule {}
