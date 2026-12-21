import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReportConfig } from './entities/report-config.entity';
import { ReportConfigService } from './report-config.service';
import { ReportConfigResolver } from './report-config.resolver';
import { DigitalExpediente } from './entities/digital-expediente.entity';
import { UserRole } from './entities/user-role.entity';
import { HistoricalSeries } from './entities/historical-series.entity';
import { IndicatorDashboard } from './entities/indicator-dashboard.entity';
import { AuditLog } from './entities/audit-log.entity';
import { Notification } from './entities/notification.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ReportConfig, Notification, AuditLog, IndicatorDashboard, HistoricalSeries, UserRole, DigitalExpediente])],
  providers: [ReportConfigService, ReportConfigResolver],
  exports: [ReportConfigService],
})
export class ReportConfigModule {}
