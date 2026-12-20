import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FuelCostRule } from './fuel-cost-rule.entity';
import { FuelCostRuleService } from './fuel-cost-rule.service';
import { FuelCostRuleResolver } from './fuel-cost-rule.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([FuelCostRule])],
  providers: [FuelCostRuleService, FuelCostRuleResolver],
  exports: [FuelCostRuleService],
})
export class FuelCostRuleModule {}
