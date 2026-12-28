import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SieCWorkshop } from './sie-c-workshops.entity';
import { SieCWorkshopsService } from './sie-c-workshops.service';
import { SieCWorkshopsResolver } from './sie-c-workshops.resolver';
import { ReportGeneratorService } from '../report-generator.service';
import { Nt1 } from '../../records/nt1/nt1.entity';
import { Nt3 } from '../../records/nt3/nt3.entity';
import { T4 } from '../../records/t4/t4.entity';

@Module({
  imports: [TypeOrmModule.forFeature([SieCWorkshop, Nt1, Nt3, T4])],
  providers: [SieCWorkshopsService, SieCWorkshopsResolver, ReportGeneratorService],
  exports: [SieCWorkshopsService],
})
export class SieCWorkshopsModule {}
