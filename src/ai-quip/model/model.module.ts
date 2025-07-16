import { Module } from '@nestjs/common';
import { ModelService } from './model.service';
import { ModelResolver } from './model.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { Model } from './entities/model.entity';
import { ModelProfile } from './mapper/model-profile';

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([Model])],
  providers: [ModelResolver, ModelService, ModelProfile],
})
export class ModelModule {}
