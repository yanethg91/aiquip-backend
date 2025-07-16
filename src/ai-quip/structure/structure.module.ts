import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { LegalPersonModule } from '../legal-person/legal-person.module';
import { Structure } from './entities/structure.entity';
import { StructureResolver } from './structure.resolver';
import { StructureService } from './structure.service';

@Module({
  imports: [
    DataSourceConnection,
    TypeOrmModule.forFeature([Structure]),
    forwardRef(() => LegalPersonModule),
  ],
  exports: [StructureService],
  providers: [StructureResolver, StructureService],
})
export class StructureModule {}
