import { Module } from '@nestjs/common';
import { GreaseResolver } from './grease.resolver';
import { GreaseService } from './grease.service';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Grease } from './entities/grease.entity';
import { GreaseProfile } from './mapper/grease-profile';

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([Grease])],
  providers: [GreaseResolver, GreaseService, GreaseProfile],
})
export class GreaseModule {}
