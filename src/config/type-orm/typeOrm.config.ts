import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { DataSourceOptions } from 'typeorm';
import { ENTITIES } from '../../../entites';
import { ConfigService } from '@nestjs/config';

export class TypeOrmConfig {
  public static base = (configService: ConfigService) => {
    return {
      host: configService.get('TYPEORM_HOST') ?? 'host.docker.internal',
      port: parseInt(configService.get('TYPEORM_PORT') || '5432', 10) ?? 5432,
      username: configService.get('TYPEORM_USERNAME') ?? 'postgres',
      password: configService.get('TYPEORM_PASSWORD ') ?? 'postgres',
      database: configService.get('TYPEORM_DATABASE') ?? 'ai-quip',
      entities: ENTITIES,
    };
  };

  public static database = (
    configService: ConfigService,
  ): TypeOrmModuleOptions => {
    return {
      type: configService.get('TYPEORM_CONNECTOR') ?? 'postgres',
      ...TypeOrmConfig.base(configService),
      synchronize: configService.get('TYPEORM_SYNCHRONIZE') ?? true,
      migrations: ['dist/**/migrations/*.js'],
      logger: 'advanced-console',
      migrationsRun: configService.get('TYPEORM_SYNCHRONIZE') ?? true,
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
