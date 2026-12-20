import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SalaryScale } from './entities/salary-scale.entity';
import { SalaryScaleService } from './salary-scale.service';
import { SalaryScaleResolver } from './salary-scale.resolver';
import { SalaryScaleProfile } from './mapper/salary-scale-profile';
import { registerEnumType } from '@nestjs/graphql';
import { SalaryScaleGrade } from './entities/salary-scale.entity';

registerEnumType(SalaryScaleGrade, {
  name: 'SalaryScaleGrade',
});

@Module({
  imports: [TypeOrmModule.forFeature([SalaryScale])],
  providers: [SalaryScaleService, SalaryScaleResolver, SalaryScaleProfile],
  exports: [SalaryScaleService],
})
export class SalaryScaleModule {}
