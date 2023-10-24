import { Module } from '@nestjs/common';
import { UomService } from './uom.service';
import { UomResolver } from './uom.resolver';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Uom } from './entities/uom.entity';

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([Uom])],
  providers: [UomResolver, UomService],
})
export class UomModule {}
