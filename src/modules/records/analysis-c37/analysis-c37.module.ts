import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnalysisC37 } from './analysis-c37.entity';
import { AnalysisC37Service } from './analysis-c37.service';
import { AnalysisC37Resolver } from './analysis-c37.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([AnalysisC37])],
  providers: [AnalysisC37Service, AnalysisC37Resolver],
  exports: [AnalysisC37Service],
})
export class AnalysisC37Module {}
