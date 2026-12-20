import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { IndicatorDashboard } from './indicator-dashboard.entity';
import { IndicatorDashboardService } from './indicator-dashboard.service';
import { CreateIndicatorDashboardInput, UpdateIndicatorDashboardInput } from './indicator-dashboard.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('IndicatorDashboardPage')
export class IndicatorDashboardPage {
  @Field(() => Int)
  count: number;

  @Field(() => [IndicatorDashboard], { nullable: 'items' })
  items: IndicatorDashboard[];
}

@Resolver(() => IndicatorDashboard)
export class IndicatorDashboardResolver {
  constructor(private readonly service: IndicatorDashboardService) {}

  @Query(() => IndicatorDashboardPage, { name: 'indicatorDashboards' })
  async indicatorDashboards(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => IndicatorDashboard, { name: 'createIndicatorDashboard' })
  async createIndicatorDashboard(@Args('input') input: CreateIndicatorDashboardInput) {
    return this.service.create(input);
  }

  @Mutation(() => IndicatorDashboard, { name: 'updateIndicatorDashboard' })
  async updateIndicatorDashboard(@Args('input') input: UpdateIndicatorDashboardInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteIndicatorDashboard' })
  async deleteIndicatorDashboard(@Args('id', { type: () => [ID] }) id: string[]) {
    return this.service.remove(id);
  }
}
