import { Module } from '@nestjs/common';
import { GreaseTypeResolver } from './grease-type.resolver';
import { GreaseTypeService } from './grease-type.service';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GreaseType } from './entities/grease-type.entity';
import { GreaseTypeProfile } from './mapper/grease-type-profile';

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([GreaseType])],
  providers: [GreaseTypeResolver, GreaseTypeService, GreaseTypeProfile],
})
export class GreaseTypeModule {}
