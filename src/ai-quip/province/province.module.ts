import { Module } from '@nestjs/common';
import { ProvinceService } from './province.service';
import { ProvinceResolver } from './province.resolver';
import { ProvinceProfile } from './mapper/province-profile';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSourceConnection } from 'src/config/type-orm/datasource.module';
import { Province } from './entities/province.entity';

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([Province])],
  providers: [ProvinceResolver, ProvinceService, ProvinceProfile],
})
export class ProvinceModule {}
