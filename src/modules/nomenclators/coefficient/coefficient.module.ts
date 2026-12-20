import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Coefficient } from './coefficient.entity';
import { CoefficientService } from './coefficient.service';
import { CoefficientResolver } from './coefficient.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Coefficient])],
  providers: [CoefficientService, CoefficientResolver],
  exports: [CoefficientService],
})
export class CoefficientModule {}
