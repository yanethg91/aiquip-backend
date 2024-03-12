import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriverConfig } from '@nestjs/apollo';
import { apollo } from './config/graphql/apollo';
import { AutomapperModule } from '@automapper/nestjs';
import { classes } from '@automapper/classes';
import { DateScalar } from './config/graphql/date.scalars';
import { TypeOrmConfig } from './config/type-orm/typeOrm.config';
import { EngineTypeModule } from './ai-quip/engine-type/engine-type.module';
import { PersonPositionModule } from './ai-quip/person-position/person-position.module';
import { CurrentSituationModule } from './ai-quip/current-situation/current-situation.module';
import { TechnicalStateModule } from './ai-quip/technical-state/technical-state.module';
import { EquipmentGroupModule } from './ai-quip/equipment-group/equipment-group.module';
import { BrandModule } from './ai-quip/brand/brand.module';
import { ModelModule } from './ai-quip/model/model.module';
import { EquipmentTypeModule } from './ai-quip/equipment-type/equipment-type.module';
import { MachineryTypeModule } from './ai-quip/machinery-type/machinery-type.module';
import { DowngradeComponentModule } from './ai-quip/downgrade-component/downgrade-component.module';
import { DowngradeComponentStateModule } from './ai-quip/downgrade-component-state/downgrade-component-state.module';
import { EquipmentModule } from './ai-quip/equipment/equipment.module';
import { CountryModule } from './ai-quip/country/country.module';
import { EquipmentClassifierModule } from './ai-quip/equipment-classifier/equipment-classifier.module';
import { ProvinceModule } from './ai-quip/province/province.module';
import { LegalPersonRegistryModule } from './ai-quip/legal-person-registry/legal-person-registry.module';
import { LegalPersonModule } from './ai-quip/legal-person/legal-person.module';
import { UomSystemModule } from './ai-quip/uom-system/uom-system.module';
import { UomTypeModule } from './ai-quip/uom-type/uom-type.module';
import { UomModule } from './ai-quip/uom/uom.module';
import { LegalPersonTypeModule } from './ai-quip/legal-person-type/legal-person-type.module';
import { DepreciationModule } from './ai-quip/depreciation/depreciation.module';
import { OperationModule } from './ai-quip/operation/operation.module';
import { RequestsForTransfersDowngradesModule } from './ai-quip/requests-for-transfers-downgrades/requests-for-transfers-downgrades.module';
import { EquipmentWheelModule } from './ai-quip/equipment-wheel/equipment-wheel.module';
import { EquipmentBatteryModule } from './ai-quip/equipment-battery/equipment-battery.module';
import { EquipmentEngineModule } from './ai-quip/equipment-engine/equipment-engine.module';

@Module({
  imports: [
    // Accept dotenv file for environment control
    ConfigModule.forRoot({
      isGlobal: true, // Global configuration YESs
      envFilePath: ['.env'],
    }),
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
    EquipmentWheelModule,
    EquipmentBatteryModule,
    EquipmentEngineModule,
  ],
  providers: [DateScalar],
})
export class AppModule {}
//   implements NestModule {
//   configure(consumer: MiddlewareConsumer) {
//     // consumer.apply(LoggerMiddleware).forRoutes('*');
//   }
// }
