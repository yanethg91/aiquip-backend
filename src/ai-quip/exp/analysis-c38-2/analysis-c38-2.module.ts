import { Module } from '@nestjs/common';
import { AnalysisC38_2Service } from './analysis-c38-2.service';
import { AnalysisC38_2Resolver } from './analysis-c38-2.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnalysisC38_2 } from './entities/analysis-c38-2.entity';
import { AnalysisC38_2Profile } from './mapper/analysis-c38-2-profile';

@Module({
  imports: [TypeOrmModule.forFeature([AnalysisC38_2])],
  providers: [
    AnalysisC38_2Resolver,
    AnalysisC38_2Service,
    AnalysisC38_2Profile,
  ],
  exports: [AnalysisC38_2Service],
})
export class AnalysisC38_2Module {}
