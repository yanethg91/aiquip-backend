import { Module } from '@nestjs/common';
import { DataSourceConfig } from './datasource.config';

export const DATA_CONNECTION = 'DataConnection';

@Module({
  providers: [
    {
      provide: DATA_CONNECTION,
      useValue: DataSourceConfig.getConnection(),
    },
  ],
  exports: [DATA_CONNECTION],
})
export class DataSourceConnection {}
