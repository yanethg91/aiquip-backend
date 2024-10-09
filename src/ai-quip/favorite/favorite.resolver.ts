import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { FavoriteService } from './favorite.service';
import { Favorite } from './entities/favorite.entity';
import { CreateFavoriteInput } from './dto/create-favorite.input';
import { UpdateFavoriteInput } from './dto/update-favorite.input';
import { FavoriteDto } from './dto/favorite.dto';
import { GetUserInfo } from '../../common/decorators/user-info.decorators';

@Resolver(() => Favorite)
export class FavoriteResolver {
  constructor(private readonly favoriteService: FavoriteService) {}

  @Mutation(() => FavoriteDto)
  createFavorite(
    @Args('createFavoriteInput') createFavoriteInput: CreateFavoriteInput,
    @GetUserInfo() userMail: string,
  ) {
    return this.favoriteService.create(createFavoriteInput, userMail);
  }

  @Query(() => [FavoriteDto], { name: 'findAllFavoriteDto' })
  findAll(@GetUserInfo() userMail: string) {
    return this.favoriteService.findAll(userMail);
  }

  @Mutation(() => FavoriteDto)
  updateFavorite(
    @Args('updateFavoriteInput') updateFavoriteInput: UpdateFavoriteInput,
  ) {
    return this.favoriteService.update(updateFavoriteInput);
  }

  @Mutation(() => Boolean)
  removeFavorite(@Args('id', { type: () => String }) id: string) {
    return this.favoriteService.remove(id);
  }
}
