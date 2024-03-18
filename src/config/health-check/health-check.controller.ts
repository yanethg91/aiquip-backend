import { Controller, Get, Inject } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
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
    private readonly configService: ConfigService,
    @Inject(DATA_CONNECTION) private connection: DataSource,
  ) {}

  @Get()
  @HealthCheck()
  check() {
    return this.healthService.check([
      () => this.http.pingCheck('aiquip', this.configService.get('BASE_URL')),
      () =>
        this.db.pingCheck('postgres', {
          connection: this.connection,
        }),
      () =>
        this.diskIndicator.checkStorage('storage', {
          path: this.configService.get('DISC_DIR'),
          thresholdPercent: this.configService.get('DISC_DIR_THRESHOLD'),
        }),
      () =>
        this.memoryIndicator.checkHeap(
          'memory',
          this.configService.get('MEMORY_SIZE'),
        ),
    ]);
  }

  @Get('/up')
  @HealthCheck()
  checkUp() {
    return 'up';
  }
}
