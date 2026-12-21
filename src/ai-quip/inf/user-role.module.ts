import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserRole } from './entities/user-role.entity';
import { UserRoleService } from './user-role.service';
import { UserRoleResolver } from './user-role.resolver';
import { DigitalExpediente } from './entities/digital-expediente.entity';
import { ReportConfig } from './entities/report-config.entity';
import { HistoricalSeries } from './entities/historical-series.entity';
import { IndicatorDashboard } from './entities/indicator-dashboard.entity';
import { AuditLog } from './entities/audit-log.entity';
import { Notification } from './entities/notification.entity';

@Module({
  imports: [TypeOrmModule.forFeature([UserRole, Notification, AuditLog, IndicatorDashboard, HistoricalSeries, ReportConfig, DigitalExpediente])],
  providers: [UserRoleService, UserRoleResolver],
  exports: [UserRoleService],
})
export class UserRoleModule {}
