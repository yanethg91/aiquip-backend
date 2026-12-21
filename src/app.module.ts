import { classes } from '@automapper/classes';
import { AutomapperModule } from '@automapper/nestjs';
import { ApolloDriverConfig } from '@nestjs/apollo';
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { GraphQLModule } from '@nestjs/graphql';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BrandModule } from './ai-quip/brand/brand.module';
import { CountryModule } from './ai-quip/country/country.module';
import { CurrentSituationModule } from './ai-quip/current-situation/current-situation.module';
import { DepreciationModule } from './ai-quip/depreciation/depreciation.module';
import { DowngradeComponentStateModule } from './ai-quip/downgrade-component-state/downgrade-component-state.module';
import { DowngradeComponentModule } from './ai-quip/downgrade-component/downgrade-component.module';
import { EngineTypeModule } from './ai-quip/engine-type/engine-type.module';
import { EquipmentClassifierModule } from './ai-quip/equipment-classifier/equipment-classifier.module';
import { EquipmentBatteryModule } from './ai-quip/equipment-content/equipment-battery/equipment-battery.module';
import { EquipmentEngineModule } from './ai-quip/equipment-content/equipment-engine/equipment-engine.module';
import { EquipmentWheelModule } from './ai-quip/equipment-content/equipment-wheel/equipment-wheel.module';
import { EquipmentGroupModule } from './ai-quip/equipment-group/equipment-group.module';
import { EquipmentTypeModule } from './ai-quip/equipment-type/equipment-type.module';
import { EquipmentModule } from './ai-quip/equipment/equipment.module';
import { LegalPersonRegistryModule } from './ai-quip/legal-person-registry/legal-person-registry.module';
import { LegalPersonTypeModule } from './ai-quip/legal-person-type/legal-person-type.module';
import { LegalPersonModule } from './ai-quip/legal-person/legal-person.module';
import { MachineryTypeModule } from './ai-quip/machinery-type/machinery-type.module';
import { Model126254Module } from './ai-quip/model-126254/model-126254.module';
import { ModelModule } from './ai-quip/model/model.module';
import { OperationModule } from './ai-quip/operation/operation.module';
import { PersonPositionModule } from './ai-quip/person-position/person-position.module';
import { ProvinceModule } from './ai-quip/province/province.module';
import { RequestsForTransfersDowngradesModule } from './ai-quip/requests-for-transfers-downgrades/requests-for-transfers-downgrades.module';
import { TechnicalStateModule } from './ai-quip/technical-state/technical-state.module';
import { UomSystemModule } from './ai-quip/uom-system/uom-system.module';
import { UomTypeModule } from './ai-quip/uom-type/uom-type.module';
import { UomModule } from './ai-quip/uom/uom.module';
import { apollo } from './config/graphql/apollo';
import { DateScalar } from './config/graphql/date.scalars';
import { JsonScalar } from './config/graphql/json.scalars';
import { HealthCheckModule } from './config/health-check/health-check.module';
import { TypeOrmConfig } from './config/type-orm/typeOrm.config';
import { FuelTypeModule } from './ai-quip/fuel-type/fuel-type.module';
import { StructureModule } from './ai-quip/structure/structure.module';
import { EmailModule } from './ai-quip/email/email.module';
import { PhoneNumberModule } from './ai-quip/phone-number/phone-number.module';
import { MunicipalityModule } from './ai-quip/municipality/municipality.module';
import { FavoriteModule } from './ai-quip/favorite/favorite.module';
import { RequestsForTechnicalDowngradesModule } from './ai-quip/requests-for-technical-downgrades/requests-for-technical-downgrades.module';
import { ScheduleModule } from '@nestjs/schedule';
import { WorkflowStatusModule } from './ai-quip/workflow-status/workflow-status.module';
import { WorkflowStatusTransitionModule } from './ai-quip/workflow-status-transition/workflow-status-transition.module';
import { TechLowTypeModule } from './ai-quip/tech-low-type/tech-low-type.module';
import { CurrentSituationTempModule } from './ai-quip/current-situation-temp/current-situation-temp.module';
import { ReportsModule } from './ai-quip/reports-module/reports.module';
import { APP_GUARD } from '@nestjs/core';
import { PermissionsGuard } from './config/security/guards/permissions.guard';
import { EquipmentStandardModule } from './ai-quip/equipment-standard/equipment-standard.module';
import { RegistryC32Module } from './ai-quip/equipment-exploitation/registry-c32/registry-c32.module';
import { RoadmapModule } from './ai-quip/equipment-exploitation/roadmap/roadmap.module';
import { CoefficientModule } from './ai-quip/coefficient/coefficient.module';
import { GreaseTypeModule } from './ai-quip/grease-type/grease-type.module';
import { GreaseModule } from './ai-quip/grease/grease.module';
import { FuelModule } from './ai-quip/fuel/fuel.module';
import { OilTypeModule } from './ai-quip/oil-type/oil-type.module';
import { OilModule } from './ai-quip/oil/oil.module';
import { FuelConsumptionModule } from './ai-quip/fuel-consumption/fuel-consumption.module';
import { GreaseConsumptionModule } from './ai-quip/grease-consumption/grease-consumption.module';
import { OilConsumptionModule } from './ai-quip/oil-consumption/oil-consumption-table.module';
import { InsumoModule } from './ai-quip/insumo/insumo.module';
import { SalaryScaleModule } from './ai-quip/salary-scale/salary-scale.module';
import { SalaryGroupModule } from './ai-quip/salary-group/salary-group.module';
import { InsuranceRateModule } from './ai-quip/insurance-rate/insurance-rate.module';
import { TaxTypeModule } from './ai-quip/tax-type/tax-type.module';
import { RepairCoeffModule } from './ai-quip/repair-coeff/repair-coeff.module';
import { PriceParameterModule } from './ai-quip/price-parameter/price-parameter.module';
import { LaborCostRuleModule } from './ai-quip/labor-cost-rule/labor-cost-rule.module';
import { SocialChargeRuleModule } from './ai-quip/social-charge-rule/social-charge-rule.module';
import { TaxRuleModule } from './ai-quip/tax-rule/tax-rule.module';
import { RepairRuleModule } from './ai-quip/repair-rule/repair-rule.module';
import { FuelCostRuleModule } from './ai-quip/fuel-cost-rule/fuel-cost-rule.module';
import { OilCostRuleModule } from './ai-quip/oil-cost-rule/oil-cost-rule.module';
import { GreaseCostRuleModule } from './ai-quip/grease-cost-rule/grease-cost-rule.module';
import { DepreciationRuleModule } from './ai-quip/depreciation-rule/depreciation-rule.module';
import { CapitalCostRuleModule } from './ai-quip/capital-cost-rule/capital-cost-rule.module';
import { ProfitRuleModule } from './ai-quip/profit-rule/profit-rule.module';
import { EquipmentHourlyCostProfileModule } from './ai-quip/equipment-hourly-cost-profile/equipment-hourly-cost-profile.module';
import { CalculationModule } from './ai-quip/calculation-service/calculation.module';
import { Mtp12Module } from './ai-quip/mtp12/mtp12.module';
import { Mtp42Module } from './ai-quip/mtp4-2/mtp4-2.module';
import { Mtp5Module } from './ai-quip/mtp5/mtp5.module';
import { Mtp6Module } from './ai-quip/mtp6/mtp6.module';
import { Mtp10Module } from './ai-quip/mtp10/mtp10.module';
import { Mtp11Module } from './ai-quip/mtp11/mtp11.module';
import { Mtp13Module } from './ai-quip/mtp13/mtp13.module';
import { Mtp1Module } from './ai-quip/mtp1/mtp1.module';
import { Mtp8Module } from './ai-quip/mtp8/mtp8.module';
import { Mtp9Module } from './ai-quip/mtp9/mtp9.module';
import { Nt1Module } from './ai-quip/sitall/nt1/nt1.module';
import { Nt2Module } from './ai-quip/sitall/nt2/nt2.module';
import { Nt3Module } from './ai-quip/sitall/nt3/nt3.module';
import { Nt4Module } from './ai-quip/sitall/nt4/nt4.module';
import { T4Module } from './ai-quip/sitall/t4/t4.module';
import { BalanceModel1Module } from './ai-quip/balance/model1/balance-model1.module';
import { BalanceModel2Module } from './ai-quip/balance/model2/balance-model2.module';
import { BalanceC39Module } from './ai-quip/balance/c39/balance-c39.module';
import { BalanceValidationModule } from './ai-quip/balance/validation/balance-validation.module';
import { InvComponentModule } from './ai-quip/inv/inv-component.module';
import { InvDecommissioningDocumentModule } from './ai-quip/inv/inv-decommissioning-document.module';
import { InvDecommissioningRequestModule } from './ai-quip/inv/inv-decommissioning-request.module';
import { InvDecommissioningTransferRequestModule } from './ai-quip/inv/inv-decommissioning-transfer-request.module';
import { InvDepreciationModule } from './ai-quip/inv/inv-depreciation.module';
import { InvEquipmentModule } from './ai-quip/inv/inv-equipment.module';
import { InvOperatorAssignmentModule } from './ai-quip/inv/inv-operator-assignment.module';
import { InvTechnicalSheetModule } from './ai-quip/inv/inv-technical-sheet.module';
import { InvTransferModule } from './ai-quip/inv/inv-transfer.module';
import { InvWeeklyParalysisModule } from './ai-quip/inv/inv-weekly-paralysis.module';
import { AuditLogModule } from './ai-quip/inf/audit-log.module';
import { DigitalExpedienteModule } from './ai-quip/inf/digital-expediente.module';
import { HistoricalSeriesModule } from './ai-quip/inf/historical-series.module';
import { IndicatorDashboardModule } from './ai-quip/inf/indicator-dashboard.module';
import { NotificationModule } from './ai-quip/inf/notification.module';
import { ReportConfigModule } from './ai-quip/inf/report-config.module';
import { UserRoleModule } from './ai-quip/inf/user-role.module';

@Module({
  imports: [
    // Accept dotenv file for environment control
    ConfigModule.forRoot({
      isGlobal: true, // Global configuration YESs
      envFilePath: ['.env'],
    }),
    ScheduleModule.forRoot(),
    TypeOrmModule.forRootAsync({
      useFactory: (configService: ConfigService) => {
        return TypeOrmConfig.database(configService);
      },
      inject: [ConfigService],
      imports: [ConfigModule],
    }), // The config Module has the typeorm config
    // GraphQL configuration
    GraphQLModule.forRoot<ApolloDriverConfig>(apollo),
    // Automapper module initialization
    AutomapperModule.forRoot({
      strategyInitializer: classes(),
    }),
    // Inventario tecnico (inv) e infraestructura/reportes (inf)
    InvComponentModule,
    InvDecommissioningDocumentModule,
    InvDecommissioningRequestModule,
    InvDecommissioningTransferRequestModule,
    InvDepreciationModule,
    InvEquipmentModule,
    InvOperatorAssignmentModule,
    InvTechnicalSheetModule,
    InvTransferModule,
    InvWeeklyParalysisModule,
    AuditLogModule,
    DigitalExpedienteModule,
    HistoricalSeriesModule,
    IndicatorDashboardModule,
    NotificationModule,
    ReportConfigModule,
    UserRoleModule,

    MachineryTypeModule,
    PersonPositionModule,
    EngineTypeModule,
    DowngradeComponentModule,
    DowngradeComponentStateModule,
    CurrentSituationModule,
    TechnicalStateModule,
    BrandModule,
    ModelModule,
    EquipmentTypeModule,
    EquipmentGroupModule,
    MachineryTypeModule,
    DowngradeComponentModule,
    DowngradeComponentStateModule,
    EquipmentModule,
    EquipmentClassifierModule,
    CountryModule,
    ProvinceModule,
    UomModule,
    UomTypeModule,
    UomSystemModule,
    LegalPersonModule,
    LegalPersonRegistryModule,
    LegalPersonTypeModule,
    DepreciationModule,
    OperationModule,
    RequestsForTransfersDowngradesModule,
    RequestsForTechnicalDowngradesModule,
    EquipmentWheelModule,
    EquipmentBatteryModule,
    EquipmentEngineModule,
    Model126254Module,
    HealthCheckModule,
    FuelTypeModule,
    StructureModule,
    EmailModule,
    PhoneNumberModule,
    MunicipalityModule,
    FavoriteModule,
    WorkflowStatusModule,
    WorkflowStatusTransitionModule,
    TechLowTypeModule,
    CurrentSituationTempModule,
    ReportsModule,
    EquipmentStandardModule,
    RegistryC32Module,
    RoadmapModule,
    CoefficientModule,
    GreaseTypeModule,
    GreaseModule,
    FuelModule,
    OilTypeModule,
    OilModule,
    OilConsumptionModule,
    FuelConsumptionModule,
    GreaseConsumptionModule,
    InsumoModule,
    SalaryScaleModule,
    SalaryGroupModule,
    InsuranceRateModule,
    TaxTypeModule,
    RepairCoeffModule,
    PriceParameterModule,
    LaborCostRuleModule,
    SocialChargeRuleModule,
    TaxRuleModule,
    RepairRuleModule,
    FuelCostRuleModule,
    OilCostRuleModule,
    GreaseCostRuleModule,
    DepreciationRuleModule,
    CapitalCostRuleModule,
    ProfitRuleModule,
    EquipmentHourlyCostProfileModule,
    CalculationModule,
    Mtp12Module,
    Mtp42Module,
    Mtp5Module,
    Mtp6Module,
    Mtp10Module,
    Mtp11Module,
    Mtp13Module,
    Mtp1Module,
    Mtp8Module,
    Mtp9Module,
    Nt1Module,
    Nt2Module,
    Nt3Module,
    Nt4Module,
    T4Module,
    BalanceModel1Module,
    BalanceModel2Module,
    BalanceC39Module,
    BalanceValidationModule,
  ],
  providers: [
    DateScalar,
    JsonScalar,
    {
      provide: APP_GUARD,
      useClass: PermissionsGuard,
    },
  ],
})
export class AppModule {}

//   implements NestModule {
//   configure(consumer: MiddlewareConsumer) {
//     // consumer.apply(LoggerMiddleware).forRoutes('*');
//   }
// }
