import { Module } from '@nestjs/common';
import { OperationService } from './operation.service';
import { OperationResolver } from './operation.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Operation } from './entities/operation.entity';
import { OperationProfile } from './mapper/operation-profile';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([Operation])],
  providers: [OperationResolver, OperationService, OperationProfile],
})
export class OperationModule {}
