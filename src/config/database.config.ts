import { TypeOrmModuleOptions } from '@nestjs/typeorm';

/**
 * Configuración de base de datos:
 *  - DB_TYPE=postgres (producción, según la arquitectura del proyecto)
 *  - DB_TYPE=sqlite (desarrollo sin dependencias; valores por defecto)
 */
export const databaseConfig = (): TypeOrmModuleOptions => {
  const dbType = (process.env.DB_TYPE ?? 'sqlite').toLowerCase();
  if (dbType === 'postgres') {
    return {
      type: 'postgres',
      host: process.env.DB_HOST ?? 'localhost',
      port: Number(process.env.DB_PORT ?? 5432),
      username: process.env.DB_USERNAME ?? 'aiquip',
      password: process.env.DB_PASSWORD ?? 'aiquip',
      database: process.env.DB_NAME ?? 'aiquip',
      autoLoadEntities: true,
      synchronize: (process.env.DB_SYNCHRONIZE ?? 'true') === 'true',
      logging: (process.env.DB_LOGGING ?? 'false') === 'true',
    } as TypeOrmModuleOptions;
  }
  const sqlitePath = process.env.DB_DATABASE ?? './data/aiquip.sqlite';
  require('fs').mkdirSync(require('path').dirname(sqlitePath), { recursive: true });
  return {
    type: 'sqlite',
    database: sqlitePath,
    autoLoadEntities: true,
    synchronize: (process.env.DB_SYNCHRONIZE ?? 'true') === 'true',
    logging: (process.env.DB_LOGGING ?? 'false') === 'true',
  } as TypeOrmModuleOptions;
};
