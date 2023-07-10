import { DataSource, DataSourceOptions } from 'typeorm';
import { TypeOrmConfig } from './typeOrm.config';
import { HttpException, HttpStatus } from '@nestjs/common';
import * as Process from 'process';
import { ConfigService } from '@nestjs/config';

export class DataSourceConfig {
  private static _conn: Map<string, DataSource> = new Map<string, DataSource>();
  private static _defaultCon = 'default';

  public static getConnection(
    configService: ConfigService,
    name: string = DataSourceConfig._defaultCon,
  ): DataSource {
    if (!DataSourceConfig._conn.has(DataSourceConfig._defaultCon)) {
      name = DataSourceConfig._defaultCon;
      DataSourceConfig.createConnection(
        DataSourceConfig._defaultCon,
        TypeOrmConfig.dataSourceConnection(configService),
      );
    }

    return name && DataSourceConfig._conn.has(name)
      ? DataSourceConfig._conn.get(name)
      : null;
  }

  public static createConnection(
    name: string,
    source: DataSourceOptions,
  ): void {
    DataSourceConfig.connectionValidation(name);
    DataSourceConfig._conn.set(name, new DataSource(source));
  }

  private static connectionValidation(name: string): void {
    if (
      DataSourceConfig._conn.size ==
      parseInt(Process.env.CONNECTION_LIMIT || '10', 10)
    ) {
      throw new HttpException(
        'Connection error',
        HttpStatus.INTERNAL_SERVER_ERROR,
        {
          description: `The connection limit has been reached`,
        },
      );
    }
    if (DataSourceConfig._conn.has(name)) {
      throw new HttpException(
        'Connection error',
        HttpStatus.INTERNAL_SERVER_ERROR,
        {
          description: `The connection with name: ${name} already exist`,
        },
      );
    }
  }
}
