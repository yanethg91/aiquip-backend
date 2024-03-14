import { Controller, Get, Inject } from '@nestjs/common';
import {
  DiskHealthIndicator,
  HealthCheck,
  HealthCheckService,
  HttpHealthIndicator,
  MemoryHealthIndicator,
  TypeOrmHealthIndicator,
} from '@nestjs/terminus';
import { DataSource } from 'typeorm';
import { DATA_CONNECTION } from '../type-orm/datasource.module';

@Controller('health-check')
export class HealthCheckController {
  constructor(
    private readonly healthService: HealthCheckService,
    private readonly http: HttpHealthIndicator,
    private readonly db: TypeOrmHealthIndicator,
    private readonly diskIndicator: DiskHealthIndicator,
    private readonly memoryIndicator: MemoryHealthIndicator,
    @Inject(DATA_CONNECTION) private connection: DataSource,
  ) {}

  @Get()
  @HealthCheck()
  check() {
    return this.healthService.check([
      () =>
        this.http.pingCheck('aiquip', 'http://localhost:3003/health-check/up'),
      () =>
        this.db.pingCheck('postgres', {
          connection: this.connection,
        }),
      () =>
        this.diskIndicator.checkStorage('storage', {
          path: 'c:/',
          thresholdPercent: 0.5,
        }),
      () => this.memoryIndicator.checkHeap('memory', 30 * 1024 * 1024),
    ]);
  }

  @Get('/up')
  @HealthCheck()
  checkUp() {
    return 'up';
  }
}
