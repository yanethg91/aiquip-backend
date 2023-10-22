import { Module } from '@nestjs/common';
import { LegalPersonService } from './legal-person.service';
import { LegalPersonResolver } from './legal-person.resolver';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LegalPerson } from './entities/legal-person.entity';

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([LegalPerson])],
  providers: [LegalPersonResolver, LegalPersonService],
})
export class LegalPersonModule {}
