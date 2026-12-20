import { Module } from '@nestjs/common';
import { AnalysisC37Service } from './analysis-c37.service';
import { AnalysisC37Resolver } from './analysis-c37.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnalysisC37 } from './entities/analysis-c37.entity';
import { AnalysisC37Profile } from './mapper/analysis-c37-profile';

@Module({
  imports: [TypeOrmModule.forFeature([AnalysisC37])],
  providers: [AnalysisC37Resolver, AnalysisC37Service, AnalysisC37Profile],
  exports: [AnalysisC37Service],
})
export class AnalysisC37Module {}
