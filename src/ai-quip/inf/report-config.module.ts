import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReportConfig } from './entities/report-config.entity';
import { ReportConfigService } from './report-config.service';
import { ReportConfigResolver } from './report-config.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([ReportConfig])],
  providers: [ReportConfigService, ReportConfigResolver],
  exports: [ReportConfigService],
})
export class ReportConfigModule {}
