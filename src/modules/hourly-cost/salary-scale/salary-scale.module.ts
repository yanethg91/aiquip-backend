import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SalaryScale } from './salary-scale.entity';
import { SalaryScaleService } from './salary-scale.service';
import { SalaryScaleResolver } from './salary-scale.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([SalaryScale])],
  providers: [SalaryScaleService, SalaryScaleResolver],
  exports: [SalaryScaleService],
})
export class SalaryScaleModule {}
