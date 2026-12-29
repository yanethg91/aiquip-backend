import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { ConfigModule } from '@nestjs/config';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { TypeOrmModule } from '@nestjs/typeorm';
import { join } from 'path';

import { databaseConfig } from './config/database.config';
import { GqlJwtAuthGuard } from './auth/guards/global-jwt.guard';
import { AuthModule } from './auth/auth.module';
import { UomModule } from './modules/uom/uom.module';
import { EquipmentModule } from './modules/equipment/equipment.module';
import { DepreciationModule } from './modules/depreciation/depreciation.module';
import { EquipmentClassifierModule } from './modules/nomenclators/equipment-classifier/equipment-classifier.module';
import { EquipmentStandardModule } from './modules/nomenclators/equipment-standard/equipment-standard.module';
import { PersonPositionModule } from './modules/nomenclators/person-position/person-position.module';
import { LegalPersonModule } from './modules/legal-person/legal-person.module';
import { StructureModule } from './modules/structure/structure.module';
import { WorkflowModule } from './modules/workflow/workflow.module';
import { DowngradesModule } from './modules/downgrades/downgrades.module';
import { EquipmentHourlyCostProfileModule } from './modules/hourly-cost/equipment-hourly-cost-profile/equipment-hourly-cost-profile.module';
import { OilConsumptionModule } from './modules/consumption/oil-consumption/oil-consumption.module';
import { InsumoModule } from './modules/insumos/insumo.module';
import { ReportsModule } from './modules/reports/reports.module';
import { StorageModule } from './modules/storage/storage.module';
import { CountryModule } from './modules/nomenclators/country/country.module';
import { ProvinceModule } from './modules/nomenclators/province/province.module';
import { MunicipalityModule } from './modules/nomenclators/municipality/municipality.module';
import { LegalPersonRegistryModule } from './modules/nomenclators/legal-person-registry/legal-person-registry.module';
import { EquipmentGroupModule } from './modules/nomenclators/equipment-group/equipment-group.module';
import { EquipmentTypeModule } from './modules/nomenclators/equipment-type/equipment-type.module';
import { MachineryTypeModule } from './modules/nomenclators/machinery-type/machinery-type.module';
import { EngineTypeModule } from './modules/nomenclators/engine-type/engine-type.module';
import { CurrentSituationModule } from './modules/nomenclators/current-situation/current-situation.module';
import { TechnicalStateModule } from './modules/nomenclators/technical-state/technical-state.module';
import { BrandModule } from './modules/nomenclators/brand/brand.module';
import { ModelModule } from './modules/nomenclators/model/model.module';
import { DowngradeComponentModule } from './modules/nomenclators/downgrade-component/downgrade-component.module';
import { DowngradeComponentStateModule } from './modules/nomenclators/downgrade-component-state/downgrade-component-state.module';
import { OperationModule } from './modules/nomenclators/operation/operation.module';
import { FuelTypeModule } from './modules/nomenclators/fuel-type/fuel-type.module';
import { FuelModule } from './modules/nomenclators/fuel/fuel.module';
import { OilTypeModule } from './modules/nomenclators/oil-type/oil-type.module';
import { OilModule } from './modules/nomenclators/oil/oil.module';
import { GreaseTypeModule } from './modules/nomenclators/grease-type/grease-type.module';
import { GreaseModule } from './modules/nomenclators/grease/grease.module';
import { CoefficientModule } from './modules/nomenclators/coefficient/coefficient.module';
import { Model126254Module } from './modules/nomenclators/model-126254/model126254.module';
import { UserRoleModule } from './modules/infra/user-role/user-role.module';
import { NotificationModule } from './modules/infra/notification/notification.module';
import { AuditLogModule } from './modules/infra/audit-log/audit-log.module';
import { DigitalExpedienteModule } from './modules/infra/digital-expediente/digital-expediente.module';
import { ReportConfigModule } from './modules/infra/report-config/report-config.module';
import { ReportFavoriteModule } from './modules/reports/report-favorite/report-favorite.module';
import { CapitalCostRuleModule } from './modules/hourly-cost/capital-cost-rule/capital-cost-rule.module';
import { DepreciationRuleModule } from './modules/hourly-cost/depreciation-rule/depreciation-rule.module';
import { FuelCostRuleModule } from './modules/hourly-cost/fuel-cost-rule/fuel-cost-rule.module';
import { GreaseCostRuleModule } from './modules/hourly-cost/grease-cost-rule/grease-cost-rule.module';
import { OilCostRuleModule } from './modules/hourly-cost/oil-cost-rule/oil-cost-rule.module';
import { LaborCostRuleModule } from './modules/hourly-cost/labor-cost-rule/labor-cost-rule.module';
import { ProfitRuleModule } from './modules/hourly-cost/profit-rule/profit-rule.module';
import { RepairRuleModule } from './modules/hourly-cost/repair-rule/repair-rule.module';
import { SocialChargeRuleModule } from './modules/hourly-cost/social-charge-rule/social-charge-rule.module';
import { TaxRuleModule } from './modules/hourly-cost/tax-rule/tax-rule.module';
import { InsuranceRateModule } from './modules/hourly-cost/insurance-rate/insurance-rate.module';
import { TaxTypeModule } from './modules/hourly-cost/tax-type/tax-type.module';
import { RepairCoeffModule } from './modules/hourly-cost/repair-coeff/repair-coeff.module';
import { SalaryGroupModule } from './modules/hourly-cost/salary-group/salary-group.module';
import { SalaryScaleModule } from './modules/hourly-cost/salary-scale/salary-scale.module';
import { PriceParameterModule } from './modules/hourly-cost/price-parameter/price-parameter.module';
import { FuelConsumptionModule } from './modules/consumption/fuel-consumption/fuel-consumption.module';
import { GreaseConsumptionModule } from './modules/consumption/grease-consumption/grease-consumption.module';
import { AnalysisC35Module } from './modules/records/analysis-c35/analysis-c35.module';
import { AnalysisC37Module } from './modules/records/analysis-c37/analysis-c37.module';
import { AnalysisC38OneModule } from './modules/records/analysis-c38-1/analysis-c38-one.module';
import { AnalysisC38TwoModule } from './modules/records/analysis-c38-2/analysis-c38-two.module';
import { Form126204Module } from './modules/records/form-126-204/form126204.module';
import { Form126241Module } from './modules/records/form-126-241/form126241.module';
import { Form126254Module } from './modules/records/form-126-254/form126254.module';
import { ProductionC33Module } from './modules/records/production-c33/production-c33.module';
import { UtilizationC34Module } from './modules/records/utilization-c34/utilization-c34.module';
import { WorkOrderC32AModule } from './modules/records/work-order-c32a/work-order-c32-a.module';
import { TariffModule } from './modules/records/tariff/tariff.module';
import { TireBatteryModule } from './modules/records/tire-battery/tire-battery.module';
import { HistoricalSeriesModule } from './modules/records/historical-series/historical-series.module';
import { IndicatorDashboardModule } from './modules/records/indicator-dashboard/indicator-dashboard.module';
import { InvComponentModule } from './modules/records/inv-component/inv-component.module';
import { InvTechnicalSheetModule } from './modules/records/inv-technical-sheet/inv-technical-sheet.module';
import { InvTransferModule } from './modules/records/inv-transfer/inv-transfer.module';
import { InvOperatorAssignmentModule } from './modules/records/inv-operator-assignment/inv-operator-assignment.module';
import { InvDepreciationModule } from './modules/records/inv-depreciation/inv-depreciation.module';
import { InvDecommissioningDocumentModule } from './modules/records/inv-decommissioning-document/inv-decommissioning-document.module';
import { InvDecommissioningRequestModule } from './modules/records/inv-decommissioning-request/inv-decommissioning-request.module';
import { InvDecommissioningTransferRequestModule } from './modules/records/inv-decommissioning-transfer-request/inv-decommissioning-transfer-request.module';
import { InvEquipmentModule } from './modules/records/inv-equipment/inv-equipment.module';
import { InvGpsLinkModule } from './modules/records/inv-gps-link/inv-gps-link.module';
import { KmRecordModule } from './modules/records/km-record/km-record.module';
import { SieCWorkshopsModule } from './modules/reports/sie-c-workshops/sie-c-workshops.module';
import { HojaRutaModule } from './modules/records/form-hoja-ruta/hoja-ruta.module';
import { ExpAnalysisModule } from './modules/records/exp-analysis/exp-analysis.module';
import { BalanceMechanizationModule } from './modules/records/balance-mechanization/balance-mechanization.module';
import { BalanceCalculationsModule } from './modules/records/balance-calculations/balance-calculations.module';
import { InvWeeklyParalysisModule } from './modules/records/inv-weekly-paralysis/inv-weekly-paralysis.module';
import { Mtp1Module } from './modules/records/mtp1/mtp1.module';
import { Mtp42Module } from './modules/records/mtp42/mtp42.module';
import { Mtp5Module } from './modules/records/mtp5/mtp5.module';
import { Mtp6Module } from './modules/records/mtp6/mtp6.module';
import { Mtp8Module } from './modules/records/mtp8/mtp8.module';
import { Mtp9Module } from './modules/records/mtp9/mtp9.module';
import { Mtp10Module } from './modules/records/mtp10/mtp10.module';
import { Mtp11Module } from './modules/records/mtp11/mtp11.module';
import { Mtp12Module } from './modules/records/mtp12/mtp12.module';
import { Mtp13Module } from './modules/records/mtp13/mtp13.module';
import { Nt1Module } from './modules/records/nt1/nt1.module';
import { Nt2Module } from './modules/records/nt2/nt2.module';
import { Nt3Module } from './modules/records/nt3/nt3.module';
import { Nt4Module } from './modules/records/nt4/nt4.module';
import { T4Module } from './modules/records/t4/t4.module';
import { BalanceModel1Module } from './modules/records/balance-model1/balance-model1.module';
import { BalanceModel2Module } from './modules/records/balance-model2/balance-model2.module';
import { BalanceC39Module } from './modules/records/balance-c39/balance-c39.module';
import { BalanceValidationModule } from './modules/records/balance-validation/balance-validation.module';

@Module({
  providers: [{ provide: APP_GUARD, useClass: GqlJwtAuthGuard }],
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({ useFactory: databaseConfig }),
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src', 'schema.gql'),
      sortSchema: true,
      playground: true,
      introspection: true,
      csrfPrevention: false,
      context: ({ req }) => ({ req }),
    }),
    AuthModule,
    UomModule,
    EquipmentModule,
    DepreciationModule,
    EquipmentClassifierModule,
    EquipmentStandardModule,
    PersonPositionModule,
    LegalPersonModule,
    StructureModule,
    WorkflowModule,
    DowngradesModule,
    EquipmentHourlyCostProfileModule,
    OilConsumptionModule,
    InsumoModule,
    ReportsModule,
    StorageModule,
    CountryModule,
    ProvinceModule,
    MunicipalityModule,
    LegalPersonRegistryModule,
    EquipmentGroupModule,
    EquipmentTypeModule,
    MachineryTypeModule,
    EngineTypeModule,
    CurrentSituationModule,
    TechnicalStateModule,
    BrandModule,
    ModelModule,
    DowngradeComponentModule,
    DowngradeComponentStateModule,
    OperationModule,
    FuelTypeModule,
    FuelModule,
    OilTypeModule,
    OilModule,
    GreaseTypeModule,
    GreaseModule,
    CoefficientModule,
    Model126254Module,
    UserRoleModule,
    NotificationModule,
    AuditLogModule,
    DigitalExpedienteModule,
    ReportConfigModule,
    ReportFavoriteModule,
    CapitalCostRuleModule,
    DepreciationRuleModule,
    FuelCostRuleModule,
    GreaseCostRuleModule,
    OilCostRuleModule,
    LaborCostRuleModule,
    ProfitRuleModule,
    RepairRuleModule,
    SocialChargeRuleModule,
    TaxRuleModule,
    InsuranceRateModule,
    TaxTypeModule,
    RepairCoeffModule,
    SalaryGroupModule,
    SalaryScaleModule,
    PriceParameterModule,
    FuelConsumptionModule,
    GreaseConsumptionModule,
    AnalysisC35Module,
    AnalysisC37Module,
    AnalysisC38OneModule,
    AnalysisC38TwoModule,
    Form126204Module,
    Form126241Module,
    Form126254Module,
    ProductionC33Module,
    UtilizationC34Module,
    WorkOrderC32AModule,
    TariffModule,
    TireBatteryModule,
    HistoricalSeriesModule,
    IndicatorDashboardModule,
    InvComponentModule,
    InvTechnicalSheetModule,
    InvTransferModule,
    InvOperatorAssignmentModule,
    InvDepreciationModule,
    InvDecommissioningDocumentModule,
    InvDecommissioningRequestModule,
    InvDecommissioningTransferRequestModule,
    InvEquipmentModule,
    InvGpsLinkModule,
    KmRecordModule,
    SieCWorkshopsModule,
    BalanceMechanizationModule,
    BalanceCalculationsModule,
    InvWeeklyParalysisModule,
    Mtp1Module,
    Mtp42Module,
    Mtp5Module,
    Mtp6Module,
    Mtp8Module,
    Mtp9Module,
    Mtp10Module,
    Mtp11Module,
    Mtp12Module,
    Mtp13Module,
    Nt1Module,
    Nt2Module,
    Nt3Module,
    Nt4Module,
    T4Module,
    BalanceModel1Module,
    BalanceModel2Module,
    BalanceC39Module,
    BalanceValidationModule,
    HojaRutaModule,
    ExpAnalysisModule,
  ],
})
export class AppModule {}
