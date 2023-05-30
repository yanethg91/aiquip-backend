import { Module } from '@nestjs/common';
import { EngineTypeService } from './engine-type.service';
import { EngineTypeResolver } from './engine-type.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSourceConnection } from 'src/config/type-orm/datasource.module';
import { EngineType } from './entities/engine-type.entity';
import { EngineTypeProfile } from './mapper/engine-type-profile';

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([EngineType])],
  providers: [EngineTypeResolver, EngineTypeService, EngineTypeProfile],
})
export class EngineTypeModule {}
