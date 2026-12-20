import { Module } from '@nestjs/common';
import { AnalysisC38_1Service } from './analysis-c38-1.service';
import { AnalysisC38_1Resolver } from './analysis-c38-1.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnalysisC38_1 } from './entities/analysis-c38-1.entity';
import { AnalysisC38_1Profile } from './mapper/analysis-c38-1-profile';

@Module({
  imports: [TypeOrmModule.forFeature([AnalysisC38_1])],
  providers: [
    AnalysisC38_1Resolver,
    AnalysisC38_1Service,
    AnalysisC38_1Profile,
  ],
  exports: [AnalysisC38_1Service],
})
export class AnalysisC38_1Module {}
