import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { HistoricalSeries } from './historical-series.entity';
import { HistoricalSeriesService } from './historical-series.service';
import { CreateHistoricalSeriesInput, UpdateHistoricalSeriesInput } from './historical-series.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('HistoricalSeriesPage')
export class HistoricalSeriesPage {
  @Field(() => Int)
  count: number;

  @Field(() => [HistoricalSeries], { nullable: 'items' })
  items: HistoricalSeries[];
}

@Resolver(() => HistoricalSeries)
export class HistoricalSeriesResolver {
  constructor(private readonly service: HistoricalSeriesService) {}

  @Query(() => HistoricalSeriesPage, { name: 'historicalSeries' })
  async historicalSeries(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => HistoricalSeries, { name: 'createHistoricalSeries' })
  async createHistoricalSeries(@Args('input') input: CreateHistoricalSeriesInput) {
    return this.service.create(input);
  }

  @Mutation(() => HistoricalSeries, { name: 'updateHistoricalSeries' })
  async updateHistoricalSeries(@Args('input') input: UpdateHistoricalSeriesInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteHistoricalSeries' })
  async deleteHistoricalSeries(@Args('id', { type: () => [ID] }) id: string[]) {
    return this.service.remove(id);
  }
}
