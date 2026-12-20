import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InsuranceRate } from './entities/insurance-rate.entity';
import { InsuranceRateService } from './insurance-rate.service';
import { InsuranceRateResolver } from './insurance-rate.resolver';
import { InsuranceRateProfile } from './mapper/insurance-rate-profile';

@Module({
  imports: [TypeOrmModule.forFeature([InsuranceRate])],
  providers: [
    InsuranceRateService,
    InsuranceRateResolver,
    InsuranceRateProfile,
  ],
  exports: [InsuranceRateService],
})
export class InsuranceRateModule {}
