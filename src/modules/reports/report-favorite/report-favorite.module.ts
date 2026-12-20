import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReportFavorite } from './report-favorite.entity';
import { ReportFavoriteService } from './report-favorite.service';
import { ReportFavoriteResolver } from './report-favorite.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([ReportFavorite])],
  providers: [ReportFavoriteService, ReportFavoriteResolver],
  exports: [ReportFavoriteService],
})
export class ReportFavoriteModule {}
