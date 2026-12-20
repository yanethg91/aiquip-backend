import { Module } from '@nestjs/common';
import { AnalysisC35Service } from './analysis-c35.service';
import { AnalysisC35Resolver } from './analysis-c35.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnalysisC35 } from './entities/analysis-c35.entity';
import { AnalysisC35Profile } from './mapper/analysis-c35-profile';

@Module({
  imports: [TypeOrmModule.forFeature([AnalysisC35])],
  providers: [AnalysisC35Resolver, AnalysisC35Service, AnalysisC35Profile],
  exports: [AnalysisC35Service],
})
export class AnalysisC35Module {}
