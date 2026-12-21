import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuditLog } from './entities/audit-log.entity';
import { AuditLogService } from './audit-log.service';
import { AuditLogResolver } from './audit-log.resolver';
import { DigitalExpediente } from './entities/digital-expediente.entity';
import { UserRole } from './entities/user-role.entity';
import { ReportConfig } from './entities/report-config.entity';
import { HistoricalSeries } from './entities/historical-series.entity';
import { IndicatorDashboard } from './entities/indicator-dashboard.entity';
import { Notification } from './entities/notification.entity';

@Module({
  imports: [TypeOrmModule.forFeature([AuditLog, Notification, IndicatorDashboard, HistoricalSeries, ReportConfig, UserRole, DigitalExpediente])],
  providers: [AuditLogService, AuditLogResolver],
  exports: [AuditLogService],
})
export class AuditLogModule {}
