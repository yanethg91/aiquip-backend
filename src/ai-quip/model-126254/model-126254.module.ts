import { Module } from '@nestjs/common';
import { Model126254Service } from './model-126254.service';
import { Model126254Resolver } from './model-126254.resolver';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Model126254 } from './entities/model-126254.entity';
import { Model126254Profile } from './mapper/model-126254-profile';

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([Model126254])],
  providers: [Model126254Service, Model126254Resolver, Model126254Profile],
})
export class Model126254Module {}
