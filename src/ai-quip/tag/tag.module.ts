import { Module } from '@nestjs/common';
import { TagService } from './tag.service';
import { TagProfile } from './mapper/tag-profile';
import { TagResolver } from './tag.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Tag } from './entities/tag.entity';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([Tag])],
  providers: [TagService, TagProfile, TagResolver],
})
export class TagModule {}
