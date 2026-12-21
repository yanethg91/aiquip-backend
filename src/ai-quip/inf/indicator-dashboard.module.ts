import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IndicatorDashboard } from './entities/indicator-dashboard.entity';
import { IndicatorDashboardService } from './indicator-dashboard.service';
import { IndicatorDashboardResolver } from './indicator-dashboard.resolver';
import { DigitalExpediente } from './entities/digital-expediente.entity';
import { UserRole } from './entities/user-role.entity';
import { ReportConfig } from './entities/report-config.entity';
import { HistoricalSeries } from './entities/historical-series.entity';
import { AuditLog } from './entities/audit-log.entity';
import { Notification } from './entities/notification.entity';

@Module({
  imports: [TypeOrmModule.forFeature([IndicatorDashboard, Notification, AuditLog, HistoricalSeries, ReportConfig, UserRole, DigitalExpediente])],
  providers: [IndicatorDashboardService, IndicatorDashboardResolver],
  exports: [IndicatorDashboardService],
})
export class IndicatorDashboardModule {}
