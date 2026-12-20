import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RepairCoeff } from './repair-coeff.entity';
import { RepairCoeffService } from './repair-coeff.service';
import { RepairCoeffResolver } from './repair-coeff.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([RepairCoeff])],
  providers: [RepairCoeffService, RepairCoeffResolver],
  exports: [RepairCoeffService],
})
export class RepairCoeffModule {}
