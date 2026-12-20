import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GreaseCostRule } from './entities/grease-cost-rule.entity';
import { GreaseCostRuleService } from './grease-cost-rule.service';
import { GreaseCostRuleResolver } from './grease-cost-rule.resolver';
import { GreaseCostRuleProfile } from './mapper/grease-cost-rule-profile';

@Module({
  imports: [TypeOrmModule.forFeature([GreaseCostRule])],
  providers: [
    GreaseCostRuleService,
    GreaseCostRuleResolver,
    GreaseCostRuleProfile,
  ],
  exports: [GreaseCostRuleService],
})
export class GreaseCostRuleModule {}
