import { DataSource, DataSourceOptions } from 'typeorm';
import { TypeOrmConfig } from './typeOrm.config';
import { HttpException, HttpStatus } from '@nestjs/common';
import * as Process from 'process';
import { ConfigService } from '@nestjs/config';

export class DataSourceConfig {
  private static conn: Map<string, DataSource> = new Map<string, DataSource>();
  private static defaultCon = 'default';

  public static getConnection(
    configService: ConfigService,
    name: string = DataSourceConfig.defaultCon,
  ): DataSource {
    if (!DataSourceConfig.conn.has(DataSourceConfig.defaultCon)) {
      name = DataSourceConfig.defaultCon;
      DataSourceConfig.createConnection(
        DataSourceConfig.defaultCon,
        TypeOrmConfig.dataSourceConnection(configService),
      );
    }

    return name && DataSourceConfig.conn.has(name)
      ? DataSourceConfig.conn.get(name)
      : null;
  }

  public static createConnection(
    name: string,
    source: DataSourceOptions,
  ): void {
    DataSourceConfig.connectionValidation(name);
    DataSourceConfig.conn.set(name, new DataSource(source));
  }

  private static connectionValidation(name: string): void {
    if (
      DataSourceConfig.conn.size ==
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
    if (DataSourceConfig.conn.has(name)) {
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
