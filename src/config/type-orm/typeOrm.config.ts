import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { DataSourceOptions } from 'typeorm';
import { ENTITIES } from '../../../entites';
import { AddMNT_REP_BAL1796062911933 } from '../../migrations/1796062911933-AddMNT_REP_BAL';
import { ConfigService } from '@nestjs/config';

export class TypeOrmConfig {
  public static base = (configService: ConfigService) => {
    return {
      host: configService.get('TYPEORM_HOST') ?? 'host.docker.internal',
      port: parseInt(configService.get('TYPEORM_PORT') || '5434', 10) ?? 5434,
      username: configService.get('TYPEORM_USERNAME') ?? 'postgres',
      password: configService.get('TYPEORM_PASSWORD') ?? 'postgres',
      database: configService.get('TYPEORM_DATABASE') ?? 'aiquip',
      entities: ENTITIES,
    };
  };

  public static database = (
    configService: ConfigService,
  ): TypeOrmModuleOptions => {
    const connector = configService.get('TYPEORM_CONNECTOR') ?? 'postgres';
    return {
      type: connector as 'postgres',
      ...TypeOrmConfig.base(configService),
      synchronize: configService.get('TYPEORM_SYNCHRONIZE') ?? false,
      migrations: [AddMNT_REP_BAL1796062911933],
      logger: 'advanced-console',
      migrationsRun: false,
      migrationsTableName:
        configService.get('TYPEORM_MIGRATIONS_NAME') ?? 'migrations',
    };
  };

  public static dataSourceConnection = (
    configService: ConfigService,
  ): DataSourceOptions => {
    return {
      type: 'postgres',
      ...TypeOrmConfig.base(configService),
    };
  };
}
