import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HistoricalSeries } from './entities/historical-series.entity';
import { HistoricalSeriesService } from './historical-series.service';
import { HistoricalSeriesResolver } from './historical-series.resolver';
import { DigitalExpediente } from './entities/digital-expediente.entity';
import { UserRole } from './entities/user-role.entity';
import { ReportConfig } from './entities/report-config.entity';
import { IndicatorDashboard } from './entities/indicator-dashboard.entity';
import { AuditLog } from './entities/audit-log.entity';
import { Notification } from './entities/notification.entity';

@Module({
  imports: [TypeOrmModule.forFeature([HistoricalSeries, Notification, AuditLog, IndicatorDashboard, ReportConfig, UserRole, DigitalExpediente])],
  providers: [HistoricalSeriesService, HistoricalSeriesResolver],
  exports: [HistoricalSeriesService],
})
export class HistoricalSeriesModule {}
