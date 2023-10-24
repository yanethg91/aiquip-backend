import { Module } from '@nestjs/common';
import { LegalPersonRegistryService } from './legal-person-registry.service';
import { LegalPersonRegistryResolver } from './legal-person-registry.resolver';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LegalPersonRegistry } from './entities/legal-person-registry.entity';

@Module({
  imports: [
    DataSourceConnection,
    TypeOrmModule.forFeature([LegalPersonRegistry]),
  ],

  providers: [LegalPersonRegistryResolver, LegalPersonRegistryService],
})
export class LegalPersonRegistryModule {}
