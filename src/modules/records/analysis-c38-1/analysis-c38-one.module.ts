import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnalysisC38One } from './analysis-c38-one.entity';
import { AnalysisC38OneService } from './analysis-c38-one.service';
import { AnalysisC38OneResolver } from './analysis-c38-one.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([AnalysisC38One])],
  providers: [AnalysisC38OneService, AnalysisC38OneResolver],
  exports: [AnalysisC38OneService],
})
export class AnalysisC38OneModule {}
