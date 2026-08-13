import { Module } from '@nestjs/common';
import { OilTypeResolver } from './oil-type.resolver';
import { OilTypeService } from './oil-type.service';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OilType } from './entities/oil-type.entity';
import { OilTypeProfile } from './mapper/oil-type-profile';

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([OilType])],
  providers: [OilTypeResolver, OilTypeService, OilTypeProfile],
})
export class OilTypeModule {}
