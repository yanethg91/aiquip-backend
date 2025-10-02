/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { FavoriteService } from './favorite.service';
import { Favorite } from './entities/favorite.entity';
import { CreateFavoriteInput } from './dto/create-favorite.input';
import { UpdateFavoriteInput } from './dto/update-favorite.input';
import { FavoriteDto } from './dto/favorite.dto';
import { GetUserInfo } from '../../common/decorators/user-info.decorators';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => Favorite)
export class FavoriteResolver {
  constructor(private readonly favoriteService: FavoriteService) {}

  @Mutation(() => FavoriteDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('favorite_create')
  createFavorite(
    @Args('createFavoriteInput') createFavoriteInput: CreateFavoriteInput,
    @GetUserInfo() userMail: string,
  ) {
    return this.favoriteService.create(createFavoriteInput, userMail);
  }

  @Query(() => [FavoriteDto], { name: 'findAllFavoriteDto' })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('favorite_list')
  findAll(@GetUserInfo() userMail: string) {
    return this.favoriteService.findAll(userMail);
  }

  @Mutation(() => FavoriteDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('favorite_update')
  updateFavorite(
    @Args('updateFavoriteInput') updateFavoriteInput: UpdateFavoriteInput,
  ) {
    return this.favoriteService.update(updateFavoriteInput);
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('favorite_delete')
  removeFavorite(@Args('id', { type: () => String }) id: string) {
    return this.favoriteService.remove(id);
  }
}
