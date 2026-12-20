import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Municipality } from './municipality.entity';
import { MunicipalityService } from './municipality.service';
import { MunicipalityResolver } from './municipality.resolver';
import { ProvinceModule } from '../../nomenclators/province/province.module';

@Module({
  imports: [TypeOrmModule.forFeature([Municipality]), ProvinceModule],
  providers: [MunicipalityService, MunicipalityResolver, ProvinceModule],
  exports: [MunicipalityService],
})
export class MunicipalityModule {}
