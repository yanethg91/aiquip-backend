import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CalculationService } from './calculation.service';
import { CalculationResolver } from './calculation.resolver';
import { LaborCostRule } from '../labor-cost-rule/entities/labor-cost-rule.entity';
import { SocialChargeRule } from '../social-charge-rule/entities/social-charge-rule.entity';
import { TaxRule } from '../tax-rule/entities/tax-rule.entity';
import { RepairRule } from '../repair-rule/entities/repair-rule.entity';
import { FuelCostRule } from '../fuel-cost-rule/entities/fuel-cost-rule.entity';
import { OilCostRule } from '../oil-cost-rule/entities/oil-cost-rule.entity';
import { GreaseCostRule } from '../grease-cost-rule/entities/grease-cost-rule.entity';
import { DepreciationRule } from '../depreciation-rule/entities/depreciation-rule.entity';
import { CapitalCostRule } from '../capital-cost-rule/entities/capital-cost-rule.entity';
import { ProfitRule } from '../profit-rule/entities/profit-rule.entity';
import { Equipment } from '../equipment/entities/equipment.entity';
import { EquipmentClassifier } from '../equipment-classifier/entities/equipment-classifier.entity';
import { EquipmentEngine } from '../equipment-content/equipment-engine/entities/equipment-engine.entity';
import { FuelConsumption } from '../fuel-consumption/entities/fuel-consumption.entity';
import { OilConsumptionTable } from '../oil-consumption/entities/oil-consumption-table.entity';
import { OilConsumptionRange } from '../oil-consumption/entities/oil-consumption-range.entity';
import { GreaseConsumption } from '../grease-consumption/entities/grease-consumption.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      LaborCostRule,
      SocialChargeRule,
      TaxRule,
      RepairRule,
      FuelCostRule,
      OilCostRule,
      GreaseCostRule,
      DepreciationRule,
      CapitalCostRule,
      ProfitRule,
      Equipment,
      EquipmentClassifier,
      EquipmentEngine,
      FuelConsumption,
      OilConsumptionTable,
      OilConsumptionRange,
      GreaseConsumption,
    ]),
  ],
  providers: [CalculationService, CalculationResolver],
  exports: [CalculationService],
})
export class CalculationModule {}
