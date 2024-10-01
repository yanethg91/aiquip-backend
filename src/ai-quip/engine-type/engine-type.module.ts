import { Module } from '@nestjs/common';
import { EngineTypeService } from './engine-type.service';
import { EngineTypeResolver } from './engine-type.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EngineType } from './entities/engine-type.entity';
import { EngineTypeProfile } from './mapper/engine-type-profile';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([EngineType])],
  providers: [EngineTypeResolver, EngineTypeService, EngineTypeProfile],
})
export class EngineTypeModule {}
