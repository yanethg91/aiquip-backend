import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IndicatorDashboard } from './entities/indicator-dashboard.entity';
import { IndicatorDashboardService } from './indicator-dashboard.service';
import { IndicatorDashboardResolver } from './indicator-dashboard.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([IndicatorDashboard])],
  providers: [IndicatorDashboardService, IndicatorDashboardResolver],
  exports: [IndicatorDashboardService],
})
export class IndicatorDashboardModule {}
