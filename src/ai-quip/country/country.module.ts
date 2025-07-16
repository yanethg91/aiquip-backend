import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { CountryResolver } from './country.resolver';
import { CountryService } from './country.service';
import { Country } from './entities/country.entity';

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([Country])],
  providers: [CountryResolver, CountryService],
})
export class CountryModule {}
