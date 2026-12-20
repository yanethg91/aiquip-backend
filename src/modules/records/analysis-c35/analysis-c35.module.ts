import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnalysisC35 } from './analysis-c35.entity';
import { AnalysisC35Service } from './analysis-c35.service';
import { AnalysisC35Resolver } from './analysis-c35.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([AnalysisC35])],
  providers: [AnalysisC35Service, AnalysisC35Resolver],
  exports: [AnalysisC35Service],
})
export class AnalysisC35Module {}
