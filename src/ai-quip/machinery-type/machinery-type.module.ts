import { Module } from '@nestjs/common';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MachineryType } from './entities/machinery-type.entity';
import { MachineryTypeResolver } from './machinery-type.resolver';
import { MachineryTypeService } from './machinery-type.service';
import { MachineryTypeProfile } from './map/machinery-type-profile';

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([MachineryType])],
  providers: [
    MachineryTypeResolver,
    MachineryTypeService,
    MachineryTypeProfile,
  ],
})
export class MachineryTypeModule {}
