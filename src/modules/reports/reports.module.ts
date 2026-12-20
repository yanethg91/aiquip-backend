import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReportFavorite } from './report-favorite/report-favorite.entity';
import { ReportsService } from './reports.service';
import { ReportsResolver } from './reports.resolver';
import { ReportGeneratorService } from './report-generator.service';
import { EquipmentModule } from '../equipment/equipment.module';
import { DepreciationModule } from '../depreciation/depreciation.module';
import { LegalPersonModule } from '../legal-person/legal-person.module';

@Module({
  imports: [TypeOrmModule.forFeature([ReportFavorite]), EquipmentModule, DepreciationModule, LegalPersonModule],
  providers: [ReportsService, ReportsResolver, ReportGeneratorService],
  exports: [ReportsService],
})
export class ReportsModule {}
