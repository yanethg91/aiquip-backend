import { NatsClientService } from '@ai-package/trace-nats';
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSourceConnection } from 'src/config/type-orm/datasource.module';
import { CountryResolver } from './country.resolver';
import { CountryService } from './country.service';
import { Country } from './entities/country.entity';

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([Country])],
  providers: [CountryResolver, CountryService, NatsClientService],
})
export class CountryModule {}
