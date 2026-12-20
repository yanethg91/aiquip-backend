import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { ReportFavorite } from './report-favorite.entity';
import { ReportFavoriteService } from './report-favorite.service';
import { CreateReportFavoriteInput, UpdateReportFavoriteInput } from './report-favorite.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('ReportFavoritePage')
export class ReportFavoritePage {
  @Field(() => Int)
  count: number;

  @Field(() => [ReportFavorite], { nullable: 'items' })
  items: ReportFavorite[];
}

@Resolver(() => ReportFavorite)
export class ReportFavoriteResolver {
  constructor(private readonly service: ReportFavoriteService) {}


  @Query(() => ReportFavoritePage, { name: 'findAllFavoriteDto' })
  async findAllFavoriteDto(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => ReportFavorite, { name: 'createFavorite' })
  async createFavorite(@Args('createFavoriteInput') input: CreateReportFavoriteInput) {
    return this.service.create(input);
  }

  @Mutation(() => ReportFavorite, { name: 'updateFavorite' })
  async updateFavorite(@Args('updateFavoriteInput') input: UpdateReportFavoriteInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'removeFavorite' })
  async removeFavorite(@Args('id', { type: () => ID }) id: string) {
    return this.service.remove([id]);
  }
}
