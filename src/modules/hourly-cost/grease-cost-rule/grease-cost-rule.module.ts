import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GreaseCostRule } from './grease-cost-rule.entity';
import { GreaseCostRuleService } from './grease-cost-rule.service';
import { GreaseCostRuleResolver } from './grease-cost-rule.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([GreaseCostRule])],
  providers: [GreaseCostRuleService, GreaseCostRuleResolver],
  exports: [GreaseCostRuleService],
})
export class GreaseCostRuleModule {}
