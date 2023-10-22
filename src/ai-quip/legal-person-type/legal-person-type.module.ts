import { Module } from '@nestjs/common';
import { LegalPersonTypeService } from './legal-person-type.service';
import { LegalPersonTypeResolver } from './legal-person-type.resolver';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LegalPersonType } from './entities/legal-person-type.entity';

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([LegalPersonType])],
  providers: [LegalPersonTypeResolver, LegalPersonTypeService],
})
export class LegalPersonTypeModule {}
