import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Notification } from './entities/notification.entity';
import { NotificationService } from './notification.service';
import { NotificationResolver } from './notification.resolver';
import { DigitalExpediente } from './entities/digital-expediente.entity';
import { UserRole } from './entities/user-role.entity';
import { ReportConfig } from './entities/report-config.entity';
import { HistoricalSeries } from './entities/historical-series.entity';
import { IndicatorDashboard } from './entities/indicator-dashboard.entity';
import { AuditLog } from './entities/audit-log.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Notification, AuditLog, IndicatorDashboard, HistoricalSeries, ReportConfig, UserRole, DigitalExpediente])],
  providers: [NotificationService, NotificationResolver],
  exports: [NotificationService],
})
export class NotificationModule {}
