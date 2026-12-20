import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HistoricalSeries } from './entities/historical-series.entity';
import { HistoricalSeriesService } from './historical-series.service';
import { HistoricalSeriesResolver } from './historical-series.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([HistoricalSeries])],
  providers: [HistoricalSeriesService, HistoricalSeriesResolver],
  exports: [HistoricalSeriesService],
})
export class HistoricalSeriesModule {}
