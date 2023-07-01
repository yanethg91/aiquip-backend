import { Module } from '@nestjs/common';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MachineryType } from './entities/Machinery-type.entity';
import { MachineryTypeResolver } from './Machinery-type.resolver';
import { MachineryTypeProfile } from './mapper/Machinery-type-profile';
import { MachineryTypeService } from './Machinery-type.service';

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([MachineryType])],
  providers: [
    MachineryTypeResolver,
    MachineryTypeService,
    MachineryTypeProfile,
  ],
})
export class MachineryTypeModule {}
