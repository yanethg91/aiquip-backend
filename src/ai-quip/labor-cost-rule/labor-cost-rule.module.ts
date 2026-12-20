import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LaborCostRule } from './entities/labor-cost-rule.entity';
import { LaborCostRuleService } from './labor-cost-rule.service';
import { LaborCostRuleResolver } from './labor-cost-rule.resolver';
import { LaborCostRuleProfile } from './mapper/labor-cost-rule-profile';

@Module({
  imports: [TypeOrmModule.forFeature([LaborCostRule])],
  providers: [
    LaborCostRuleService,
    LaborCostRuleResolver,
    LaborCostRuleProfile,
  ],
  exports: [LaborCostRuleService],
})
export class LaborCostRuleModule {}
