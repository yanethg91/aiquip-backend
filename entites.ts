import { Brand } from './src/ai-quip/brand/entities/brand.entity';
import { Country } from './src/ai-quip/country/entities/country.entity';
import { Depreciation } from './src/ai-quip/depreciation/entities/depreciation.entity';
import { EquipmentClassifier } from './src/ai-quip/equipment-classifier/entities/equipment-classifier.entity';
import { EquipmentBattery } from './src/ai-quip/equipment-content/equipment-battery/entities/equipment-battery.entity';
import { EquipmentEngine } from './src/ai-quip/equipment-content/equipment-engine/entities/equipment-engine.entity';
import { EquipmentWheel } from './src/ai-quip/equipment-content/equipment-wheel/entities/equipment-wheel.entity';
import { EquipmentGroup } from './src/ai-quip/equipment-group/entities/equipment-group.entity';
import { EquipmentType } from './src/ai-quip/equipment-type/entities/equipment-type.entity';
import { Equipment } from './src/ai-quip/equipment/entities/equipment.entity';
import { LegalPersonRegistry } from './src/ai-quip/legal-person-registry/entities/legal-person-registry.entity';
import { LegalPersonType } from './src/ai-quip/legal-person-type/entities/legal-person-type.entity';
import { LegalPerson } from './src/ai-quip/legal-person/entities/legal-person.entity';
import { Model } from './src/ai-quip/model/entities/model.entity';
import { Province } from './src/ai-quip/province/entities/province.entity';
import { RequestsForTransfersDowngrades } from './src/ai-quip/requests-for-transfers-downgrades/entities/requests-for-transfers-downgrades.entity';
import { UomSystem } from './src/ai-quip/uom-system/entities/uom-system.entity';
import { UomType } from './src/ai-quip/uom-type/entities/uom-type.entity';
import { Uom } from './src/ai-quip/uom/entities/uom.entity';
import { CurrentSituation } from './src/ai-quip/current-situation/entities/current-situation.entity';
import { DowngradeComponentState } from './src/ai-quip/downgrade-component-state/entities/downgrade-component-state.entity';
import { DowngradeComponent } from './src/ai-quip/downgrade-component/entities/downgrade-component.entity';
import { EngineType } from './src/ai-quip/engine-type/entities/engine-type.entity';
import { MachineryType } from './src/ai-quip/machinery-type/entities/machinery-type.entity';
import { Model126254 } from './src/ai-quip/model-126254/entities/model-126254.entity';
import { Operation } from './src/ai-quip/operation/entities/operation.entity';
import { PersonPosition } from './src/ai-quip/person-position/entities/person-position.entity';
import { TechnicalState } from './src/ai-quip/technical-state/entities/technical-state.entity';
import { FuelType } from './src/ai-quip/fuel-type/entities/fuel-type.entity';
import { Structure } from './src/ai-quip/structure/entities/structure.entity';
import { Email } from './src/ai-quip/email/entities/email.entity';
import { PhoneNumber } from './src/ai-quip/phone-number/entities/phone-number.entity';
import { Municipality } from './src/ai-quip/municipality/entities/municipality.entity';
import { Favorite } from './src/ai-quip/favorite/entities/favorite.entity';
import { RequestsForTechnicalDowngrades } from './src/ai-quip/requests-for-technical-downgrades/entities/requests-for-technical-downgrades.entity';
import { WorkflowStatus } from './src/ai-quip/workflow-status/entities/workflow-status.entity';
import { WorkflowStatusTransition } from './src/ai-quip/workflow-status-transition/entities/workflow-status-transition.entity';
import { TechLowType } from './src/ai-quip/tech-low-type/entities/tech-low-type.entity';
import { CurrentSituationTemp } from './src/ai-quip/current-situation-temp/entities/current-situation-temp.entity';
import { EquipmentStandard } from './src/ai-quip/equipment-standard/entities/equipment-standard.entity';
import { EquipmentStandardSelectedEquipments } from './src/ai-quip/equipment-standard/entities/equipment-standard-selected-equipments.entity';
import { RegistryC32 } from './src/ai-quip/equipment-exploitation/registry-c32/entities/registry-c32.entity';
import { Coefficient } from './src/ai-quip/coefficient/entities/coefficient.entity';
import { GreaseType } from './src/ai-quip/grease-type/entities/grease-type.entity';
import { Grease } from './src/ai-quip/grease/entities/grease.entity';
import { Fuel } from './src/ai-quip/fuel/entities/fuel.entity';
import { OilType } from './src/ai-quip/oil-type/entities/oil-type.entity';
import { Oil } from './src/ai-quip/oil/entities/oil.entity';
import { OilConsumptionTable } from './src/ai-quip/oil-consumption/entities/oil-consumption-table.entity';
import { OilConsumptionRange } from './src/ai-quip/oil-consumption/entities/oil-consumption-range.entity';
import { FuelConsumption } from './src/ai-quip/fuel-consumption/entities/fuel-consumption.entity';
import { GreaseConsumption } from './src/ai-quip/grease-consumption/entities/grease-consumption.entity';
import { Insumo } from './src/ai-quip/insumo/entities/insumo.entity';
import { InsumoPrice } from './src/ai-quip/insumo/entities/insumo-price.entity';
import { PriceParameter } from './src/ai-quip/price-parameter/entities/price-parameter.entity';
import { RepairCoeff } from './src/ai-quip/repair-coeff/entities/repair-coeff.entity';
import { TaxType } from './src/ai-quip/tax-type/entities/tax-type.entity';
import { InsuranceRate } from './src/ai-quip/insurance-rate/entities/insurance-rate.entity';
import { SalaryGroup } from './src/ai-quip/salary-group/entities/salary-group.entity';
import { SalaryScale } from './src/ai-quip/salary-scale/entities/salary-scale.entity';
import { LaborCostRule } from './src/ai-quip/labor-cost-rule/entities/labor-cost-rule.entity';
import { SocialChargeRule } from './src/ai-quip/social-charge-rule/entities/social-charge-rule.entity';
import { TaxRule } from './src/ai-quip/tax-rule/entities/tax-rule.entity';
import { RepairRule } from './src/ai-quip/repair-rule/entities/repair-rule.entity';
import { FuelCostRule } from './src/ai-quip/fuel-cost-rule/entities/fuel-cost-rule.entity';
import { OilCostRule } from './src/ai-quip/oil-cost-rule/entities/oil-cost-rule.entity';
import { GreaseCostRule } from './src/ai-quip/grease-cost-rule/entities/grease-cost-rule.entity';
import { DepreciationRule } from './src/ai-quip/depreciation-rule/entities/depreciation-rule.entity';
import { CapitalCostRule } from './src/ai-quip/capital-cost-rule/entities/capital-cost-rule.entity';
import { ProfitRule } from './src/ai-quip/profit-rule/entities/profit-rule.entity';
import { EquipmentHourlyCostProfile } from './src/ai-quip/equipment-hourly-cost-profile/entities/equipment-hourly-cost-profile.entity';
import { EquipmentHourlyCostProfilePartida } from './src/ai-quip/equipment-hourly-cost-profile/entities/equipment-hourly-cost-profile-partida.entity';

export const ENTITIES = [
  CurrentSituation,
  CurrentSituationTemp,
  EngineType,
  PersonPosition,
  TechnicalState,
  EquipmentGroup,
  Brand,
  Model,
  EquipmentType,
  MachineryType,
  DowngradeComponent,
  DowngradeComponentState,
  Equipment,
  EquipmentClassifier,
  Country,
  Province,
  LegalPerson,
  LegalPersonType,
  LegalPersonRegistry,
  Uom,
  UomSystem,
  UomType,
  Depreciation,
  Operation,
  RequestsForTransfersDowngrades,
  EquipmentBattery,
  EquipmentWheel,
  EquipmentEngine,
  Model126254,
  FuelType,
  Structure,
  Email,
  PhoneNumber,
  Municipality,
  Favorite,
  RequestsForTechnicalDowngrades,
  WorkflowStatus,
  WorkflowStatusTransition,
  TechLowType,
  EquipmentStandard,
  EquipmentStandardSelectedEquipments,
  RegistryC32,
  Coefficient,
  GreaseType,
  Grease,
  Fuel,
  OilType,
  Oil,
  OilConsumptionRange,
  OilConsumptionTable,
  FuelConsumption,
  GreaseConsumption,
  Insumo,
  InsumoPrice,
  PriceParameter,
  RepairCoeff,
  TaxType,
  InsuranceRate,
  SalaryGroup,
  SalaryScale,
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
  EquipmentHourlyCostProfile,
  EquipmentHourlyCostProfilePartida,
];
