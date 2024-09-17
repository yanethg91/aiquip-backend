import { Module } from '@nestjs/common';
import { FavoriteService } from './favorite.service';
import { FavoriteResolver } from './favorite.resolver';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Favorite } from './entities/favorite.entity';

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([Favorite])],
  providers: [FavoriteResolver, FavoriteService],
})
export class FavoriteModule {}
