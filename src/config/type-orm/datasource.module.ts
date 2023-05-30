import { Module } from '@nestjs/common';
import { DataSourceConfig } from './datasource.config';
import { ConfigService } from '@nestjs/config';

export const DATA_CONNECTION = 'DataConnection';

@Module({
  providers: [
    {
      provide: DATA_CONNECTION,
      useFactory: (configService: ConfigService) =>
        DataSourceConfig.getConnection(configService),
      inject: [ConfigService],
    },
  ],
  exports: [DATA_CONNECTION],
})
export class DataSourceConnection {}
