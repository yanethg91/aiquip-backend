import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { TerminusModule } from '@nestjs/terminus';
import { DataSourceConnection } from '../type-orm/datasource.module';
import { HealthCheckController } from './health-check.controller';

@Module({
  imports: [TerminusModule, HttpModule, DataSourceConnection],
  controllers: [HealthCheckController],
})
export class HealthCheckModule {}
