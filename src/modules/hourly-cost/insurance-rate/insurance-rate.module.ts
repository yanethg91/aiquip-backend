import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InsuranceRate } from './insurance-rate.entity';
import { InsuranceRateService } from './insurance-rate.service';
import { InsuranceRateResolver } from './insurance-rate.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([InsuranceRate])],
  providers: [InsuranceRateService, InsuranceRateResolver],
  exports: [InsuranceRateService],
})
export class InsuranceRateModule {}
