import { Module } from '@nestjs/common';
import { UomTypeService } from './uom-type.service';
import { UomTypeResolver } from './uom-type.resolver';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UomType } from './entities/uom-type.entity';

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([UomType])],
  providers: [UomTypeResolver, UomTypeService],
})
export class UomTypeModule {}
