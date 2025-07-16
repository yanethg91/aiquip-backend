import { Module } from '@nestjs/common';
import { ProvinceService } from './province.service';
import { ProvinceResolver } from './province.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { Province } from './entities/province.entity';

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([Province])],
  providers: [ProvinceResolver, ProvinceService],
})
export class ProvinceModule {}
