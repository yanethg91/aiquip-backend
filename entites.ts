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
import { AnalysisC35 } from './src/ai-quip/exp/analysis-c35/entities/analysis-c35.entity';
import { AnalysisC37 } from './src/ai-quip/exp/analysis-c37/entities/analysis-c37.entity';
import { AnalysisC38_1 } from './src/ai-quip/exp/analysis-c38-1/entities/analysis-c38-1.entity';
import { AnalysisC38_2 } from './src/ai-quip/exp/analysis-c38-2/entities/analysis-c38-2.entity';
import { AuditLog } from './src/ai-quip/inf/entities/audit-log.entity';
import { BalanceC3901 } from './src/ai-quip/balance/c39/entities/balance-c39-01.entity';
import { BalanceC3902 } from './src/ai-quip/balance/c39/entities/balance-c39-02.entity';
import { BalanceC3903 } from './src/ai-quip/balance/c39/entities/balance-c39-03.entity';
import { BalanceModel1 } from './src/ai-quip/balance/model1/entities/balance-model1.entity';
import { BalanceModel2 } from './src/ai-quip/balance/model2/entities/balance-model2.entity';
import { BalanceValidation } from './src/ai-quip/balance/validation/entities/balance-validation.entity';
import { DigitalExpediente } from './src/ai-quip/inf/entities/digital-expediente.entity';
import { Form126_204 } from './src/ai-quip/exp/form-126-204/entities/form-126-204.entity';
import { Form126_241 } from './src/ai-quip/exp/form-126-241/entities/form-126-241.entity';
import { Form126_254 } from './src/ai-quip/exp/form-126-254/entities/form-126-254.entity';
import { HistoricalSeries } from './src/ai-quip/inf/entities/historical-series.entity';
import { IndicatorDashboard } from './src/ai-quip/inf/entities/indicator-dashboard.entity';
import { InvComponent } from './src/ai-quip/inv/entities/inv-component.entity';
import { InvDecommissioningDocument } from './src/ai-quip/inv/entities/inv-decommissioning-document.entity';
import { InvDecommissioningRequest } from './src/ai-quip/inv/entities/inv-decommissioning-request.entity';
import { InvDecommissioningTransferRequest } from './src/ai-quip/inv/entities/inv-decommissioning-transfer-request.entity';
import { InvDepreciation } from './src/ai-quip/inv/entities/inv-depreciation.entity';
import { InvEquipment } from './src/ai-quip/inv/entities/inv-equipment.entity';
import { InvOperatorAssignment } from './src/ai-quip/inv/entities/inv-operator-assignment.entity';
import { InvTechnicalSheet } from './src/ai-quip/inv/entities/inv-technical-sheet.entity';
import { InvTransfer } from './src/ai-quip/inv/entities/inv-transfer.entity';
import { InvWeeklyParalysis } from './src/ai-quip/inv/entities/inv-weekly-paralysis.entity';
import { Mtp10Warning } from './src/ai-quip/mtp10/entities/mtp10.entity';
import { Mtp11FuelLogbook } from './src/ai-quip/mtp11/entities/mtp11.entity';
import { Mtp12Norm } from './src/ai-quip/mtp12/entities/mtp12.entity';
import { Mtp13TireBattery } from './src/ai-quip/mtp13/entities/mtp13.entity';
import { Mtp1AnnualPlan } from './src/ai-quip/mtp1/entities/mtp1.entity';
import { Mtp42Record } from './src/ai-quip/mtp4-2/entities/mtp4-2.entity';
import { Mtp5Aggregate } from './src/ai-quip/mtp5/entities/mtp5.entity';
import { Mtp6DailyControl } from './src/ai-quip/mtp6/entities/mtp6.entity';
import { Mtp8SparePart } from './src/ai-quip/mtp8/entities/mtp8.entity';
import { Mtp9MonthlyReport } from './src/ai-quip/mtp9/entities/mtp9.entity';
import { Notification } from './src/ai-quip/inf/entities/notification.entity';
import { Nt1Reception } from './src/ai-quip/sitall/nt1/entities/nt1.entity';
import { Nt2WorkOrder } from './src/ai-quip/sitall/nt2/entities/nt2.entity';
import { Nt3OrderRegister } from './src/ai-quip/sitall/nt3/entities/nt3.entity';
import { Nt4ProductionOrder } from './src/ai-quip/sitall/nt4/entities/nt4.entity';
import { ProductionC33 } from './src/ai-quip/exp/production-c33/entities/production-c33.entity';
import { ReportConfig } from './src/ai-quip/inf/entities/report-config.entity';
import { T4Tag } from './src/ai-quip/sitall/t4/entities/t4.entity';
import { Tariff } from './src/ai-quip/exp/tariff/entities/tariff.entity';
import { TireBattery } from './src/ai-quip/exp/tire-battery/entities/tire-battery.entity';
import { UserRole } from './src/ai-quip/inf/entities/user-role.entity';
import { UtilizationC34 } from './src/ai-quip/exp/utilization-c34/entities/utilization-c34.entity';
import { WorkOrderC32A } from './src/ai-quip/exp/work-order-c32a/entities/work-order-c32a.entity';

export const ENTITIES = [
  AnalysisC35,
  AnalysisC37,
  AnalysisC38_1,
  AnalysisC38_2,
  AuditLog,
  BalanceC3901,
  BalanceC3902,
  BalanceC3903,
  BalanceModel1,
  BalanceModel2,
  BalanceValidation,
  DigitalExpediente,
  Form126_204,
  Form126_241,
  Form126_254,
  HistoricalSeries,
  IndicatorDashboard,
  InvComponent,
  InvDecommissioningDocument,
  InvDecommissioningRequest,
  InvDecommissioningTransferRequest,
  InvDepreciation,
  InvEquipment,
  InvOperatorAssignment,
  InvTechnicalSheet,
  InvTransfer,
  InvWeeklyParalysis,
  Mtp10Warning,
  Mtp11FuelLogbook,
  Mtp12Norm,
  Mtp13TireBattery,
  Mtp1AnnualPlan,
  Mtp42Record,
  Mtp5Aggregate,
  Mtp6DailyControl,
  Mtp8SparePart,
  Mtp9MonthlyReport,
  Notification,
  Nt1Reception,
  Nt2WorkOrder,
  Nt3OrderRegister,
  Nt4ProductionOrder,
  ProductionC33,
  ReportConfig,
  T4Tag,
  Tariff,
  TireBattery,
  UserRole,
  UtilizationC34,
  WorkOrderC32A,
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
