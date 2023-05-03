import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { DataSourceOptions } from 'typeorm';
import { ENTITIES } from '../../../entites';

export class TypeOrmConfig {
  public static base = () => {
    return {
      host: process.env.TYPEORM_HOST,
      port: parseInt(process.env.TYPEORM_PORT || '5432', 10) || 5432,
      username: process.env.TYPEORM_USERNAME || 'postgres',
      password: process.env.TYPEORM_PASSWORD || 'postgres',
      database: process.env.TYPEORM_DATABASE || 'ai-quip',
      entities: ENTITIES,
    };
  };

  public static database = (): TypeOrmModuleOptions => {
    return {
      type: 'postgres',
      ...TypeOrmConfig.base(),
      synchronize: true,
      migrations: ['dist/**/migrations/*.js'],
      logger: 'advanced-console',
      migrationsRun: process.env.TYPEORM_SYNCHRONIZE == 'true' || true,
      migrationsTableName: 'migrations',
    };
  };

  public static dataSourceConnection = (): DataSourceOptions => {
    return {
      type: 'postgres',
      ...TypeOrmConfig.base(),
    };
  };
}
