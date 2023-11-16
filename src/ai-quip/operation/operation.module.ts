import { Module } from '@nestjs/common';
import { OperationService } from './operation.service';
import { OperationResolver } from './operation.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Operation } from './entities/operation.entity';
import { DataSourceConnection } from 'src/config/type-orm/datasource.module';
import { OperationProfile } from './mapper/operation-profile';

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([Operation])],
  providers: [OperationResolver, OperationService, OperationProfile],
})
export class OperationModule {}
