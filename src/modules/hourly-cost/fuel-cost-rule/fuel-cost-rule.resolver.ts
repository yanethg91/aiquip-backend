import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { FuelCostRule } from './fuel-cost-rule.entity';
import { FuelCostRuleService } from './fuel-cost-rule.service';
import { CreateFuelCostRuleInput, UpdateFuelCostRuleInput } from './fuel-cost-rule.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('FuelCostRulePage')
export class FuelCostRulePage {
  @Field(() => Int)
  count: number;

  @Field(() => [FuelCostRule], { nullable: 'items' })
  items: FuelCostRule[];
}

@Resolver(() => FuelCostRule)
export class FuelCostRuleResolver {
  constructor(private readonly service: FuelCostRuleService) {}


  @Query(() => FuelCostRulePage, { name: 'getFuelCostRule' })
  async getFuelCostRule(@Args('paginateDto', { nullable: true }) paginateDto?: PaginateDTO) {
    return this.service.findPaginated(paginateDto);
  }

  @Mutation(() => FuelCostRule, { name: 'createFuelCostRule' })
  async createFuelCostRule(@Args('createFuelCostRule') input: CreateFuelCostRuleInput) {
    return this.service.create(input);
  }

  @Mutation(() => FuelCostRule, { name: 'updateFuelCostRule' })
  async updateFuelCostRule(@Args('updateFuelCostRule') input: UpdateFuelCostRuleInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'removeFuelCostRule' })
  async removeFuelCostRule(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }
}
