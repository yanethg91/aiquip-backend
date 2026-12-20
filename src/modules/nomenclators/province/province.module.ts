import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Province } from './province.entity';
import { ProvinceService } from './province.service';
import { ProvinceResolver } from './province.resolver';
import { CountryModule } from '../../nomenclators/country/country.module';

@Module({
  imports: [TypeOrmModule.forFeature([Province]), CountryModule],
  providers: [ProvinceService, ProvinceResolver, CountryModule],
  exports: [ProvinceService],
})
export class ProvinceModule {}
