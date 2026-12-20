import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { GreaseConsumption } from './grease-consumption.entity';
import { GreaseConsumptionService } from './grease-consumption.service';
import { CreateGreaseConsumptionInput, UpdateGreaseConsumptionInput } from './grease-consumption.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('GreaseConsumptionPage')
export class GreaseConsumptionPage {
  @Field(() => Int)
  count: number;

  @Field(() => [GreaseConsumption], { nullable: 'items' })
  items: GreaseConsumption[];
}

@Resolver(() => GreaseConsumption)
export class GreaseConsumptionResolver {
  constructor(private readonly service: GreaseConsumptionService) {}


  @Query(() => GreaseConsumptionPage, { name: 'getGreaseConsumption' })
  async getGreaseConsumption(@Args('paginateDto', { nullable: true }) paginateDto?: PaginateDTO) {
    return this.service.findPaginated(paginateDto);
  }

  @Mutation(() => GreaseConsumption, { name: 'createGreaseConsumption' })
  async createGreaseConsumption(@Args('createGreaseConsumption') input: CreateGreaseConsumptionInput) {
    return this.service.create(input);
  }

  @Mutation(() => GreaseConsumption, { name: 'updateGreaseConsumption' })
  async updateGreaseConsumption(@Args('updateGreaseConsumption') input: UpdateGreaseConsumptionInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'removeGreaseConsumption' })
  async removeGreaseConsumption(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }
}
