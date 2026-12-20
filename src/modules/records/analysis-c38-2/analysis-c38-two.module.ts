import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnalysisC38Two } from './analysis-c38-two.entity';
import { AnalysisC38TwoService } from './analysis-c38-two.service';
import { AnalysisC38TwoResolver } from './analysis-c38-two.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([AnalysisC38Two])],
  providers: [AnalysisC38TwoService, AnalysisC38TwoResolver],
  exports: [AnalysisC38TwoService],
})
export class AnalysisC38TwoModule {}
