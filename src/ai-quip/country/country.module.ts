import { Module } from '@nestjs/common';
import { CountryService } from './country.service';
import { CountryResolver } from './country.resolver';
import { CountryProfile } from './mapper/country-profile';
import { Country } from './entities/country.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSourceConnection } from 'src/config/type-orm/datasource.module';

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([Country])],
  providers: [CountryResolver, CountryService, CountryProfile],
})
export class CountryModule {}
