import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DigitalExpediente } from './entities/digital-expediente.entity';
import { DigitalExpedienteService } from './digital-expediente.service';
import { DigitalExpedienteResolver } from './digital-expediente.resolver';
import { UserRole } from './entities/user-role.entity';
import { ReportConfig } from './entities/report-config.entity';
import { HistoricalSeries } from './entities/historical-series.entity';
import { IndicatorDashboard } from './entities/indicator-dashboard.entity';
import { AuditLog } from './entities/audit-log.entity';
import { Notification } from './entities/notification.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DigitalExpediente, Notification, AuditLog, IndicatorDashboard, HistoricalSeries, ReportConfig, UserRole])],
  providers: [DigitalExpedienteService, DigitalExpedienteResolver],
  exports: [DigitalExpedienteService],
})
export class DigitalExpedienteModule {}
