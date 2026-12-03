import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FuelCostRule } from './entities/fuel-cost-rule.entity';
import { FuelCostRuleService } from './fuel-cost-rule.service';
import { FuelCostRuleResolver } from './fuel-cost-rule.resolver';
import { FuelCostRuleProfile } from './mapper/fuel-cost-rule-profile';

@Module({
  imports: [TypeOrmModule.forFeature([FuelCostRule])],
  providers: [FuelCostRuleService, FuelCostRuleResolver, FuelCostRuleProfile],
  exports: [FuelCostRuleService],
})
export class FuelCostRuleModule {}
