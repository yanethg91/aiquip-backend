import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OilCostRule } from './entities/oil-cost-rule.entity';
import { OilCostRuleService } from './oil-cost-rule.service';
import { OilCostRuleResolver } from './oil-cost-rule.resolver';
import { OilCostRuleProfile } from './mapper/oil-cost-rule-profile';

@Module({
  imports: [TypeOrmModule.forFeature([OilCostRule])],
  providers: [OilCostRuleService, OilCostRuleResolver, OilCostRuleProfile],
  exports: [OilCostRuleService],
})
export class OilCostRuleModule {}
