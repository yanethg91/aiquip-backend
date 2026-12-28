import { TypeOrmModuleOptions } from '@nestjs/typeorm';

/**
 * Configuración de base de datos:
 *  - DB_TYPE=postgres (valor por defecto; PostgreSQL 16 es la base de datos objetivo)
 *  - DB_TYPE=sqlite (opcional, solo para desarrollo rápido sin dependencias)
 *
 * Notas de compatibilidad PostgreSQL:
 *  - Las columnas de fecha usan `type: Date` en las entidades: TypeORM lo mapea a
 *    `timestamp without time zone` en PostgreSQL y a `datetime` en SQLite.
 *  - El driver `pg` devuelve los tipos `numeric`/`decimal` como texto; se registra un
 *    parser para convertirlos a número y que GraphQL los exponga como Float.
 */
export const databaseConfig = (): TypeOrmModuleOptions => {
  const dbType = (process.env.DB_TYPE ?? 'postgres').toLowerCase();

  if (dbType === 'postgres') {
    // El driver pg entrega numeric/decimal (OID 1700) como cadena; convertir a número.
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const pg = require('pg');
    pg.types.setTypeParser(1700, (val: string) =>
      val === null ? null : parseFloat(val),
    );
    // bigint (OID 20) también llega como texto.
    pg.types.setTypeParser(20, (val: string) =>
      val === null ? null : parseInt(val, 10),
    );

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
