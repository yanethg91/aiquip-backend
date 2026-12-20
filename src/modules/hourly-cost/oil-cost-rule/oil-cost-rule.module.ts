import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OilCostRule } from './oil-cost-rule.entity';
import { OilCostRuleService } from './oil-cost-rule.service';
import { OilCostRuleResolver } from './oil-cost-rule.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([OilCostRule])],
  providers: [OilCostRuleService, OilCostRuleResolver],
  exports: [OilCostRuleService],
})
export class OilCostRuleModule {}
