import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriverConfig } from '@nestjs/apollo';
import { TagModule } from './ai-quip/tag/tag.module';
import { apollo } from './config/graphql/apollo';
import { AutomapperModule } from '@automapper/nestjs';
import { classes } from '@automapper/classes';
import { DateScalar } from './config/graphql/date.scalars';
import { TypeOrmConfig } from './config/type-orm/typeOrm.config';
import { LoggerMiddleware } from './config/middleware/logger.middleware';
import { APP_FILTER } from '@nestjs/core';
import { AllExceptionsFilter } from './common/error-handler/global-error.handler';
import { EngineTypeModule } from './ai-quip/engine-type/engine-type.module';
import { PersonPositionModule } from './ai-quip/person-position/person-position.module';
import { CurrentSituationModule } from './ai-quip/current-situation/current-situation.module';
import { TechnicalStateModule } from './ai-quip/technical-state/technical-state.module';
import { EquipmentGroupModule } from './ai-quip/equipment-group/equipment-group.module';
import { BrandModule } from './ai-quip/brand/brand.module';
import { ModelModule } from './ai-quip/model/model.module';
import { EquipmentTypeModule } from './ai-quip/equipment-type/equipment-type.module';
@Module({
  imports: [
    // Accept dotenv file for environment control
    ConfigModule.forRoot({
      isGlobal: true, // Global configuration YESs
    }),
    TypeOrmModule.forRootAsync({
      useFactory: () => {
        return TypeOrmConfig.database();
      },
    }), // The config Module has the typeorm config
    // GraphQL configuration
    GraphQLModule.forRoot<ApolloDriverConfig>(apollo),
    // Automapper module initialization
    AutomapperModule.forRoot({
      strategyInitializer: classes(),
    }),
    TagModule,
    PersonPositionModule,
    EngineTypeModule,
    CurrentSituationModule,
    TechnicalStateModule,
    EquipmentGroupModule,
    BrandModule,
    ModelModule,
    EquipmentTypeModule,
  ],
  controllers: [],
  providers: [
    DateScalar,
    {
      provide: APP_FILTER,
      useClass: AllExceptionsFilter,
    },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('*');
  }
}
