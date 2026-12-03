import { Module } from '@nestjs/common';
import { FavoriteService } from './favorite.service';
import { FavoriteResolver } from './favorite.resolver';

import { TypeOrmModule } from '@nestjs/typeorm';
import { Favorite } from './entities/favorite.entity';

@Module({
  imports: [ TypeOrmModule.forFeature([Favorite])],
  providers: [FavoriteResolver, FavoriteService],
})
export class FavoriteModule {}
