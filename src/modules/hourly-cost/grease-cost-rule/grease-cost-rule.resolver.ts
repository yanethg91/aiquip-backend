import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { GreaseCostRule } from './grease-cost-rule.entity';
import { GreaseCostRuleService } from './grease-cost-rule.service';
import { CreateGreaseCostRuleInput, UpdateGreaseCostRuleInput } from './grease-cost-rule.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('GreaseCostRulePage')
export class GreaseCostRulePage {
  @Field(() => Int)
  count: number;

  @Field(() => [GreaseCostRule], { nullable: 'items' })
  items: GreaseCostRule[];
}

@Resolver(() => GreaseCostRule)
export class GreaseCostRuleResolver {
  constructor(private readonly service: GreaseCostRuleService) {}


  @Query(() => GreaseCostRulePage, { name: 'getGreaseCostRule' })
  async getGreaseCostRule(@Args('paginateDto', { nullable: true }) paginateDto?: PaginateDTO) {
    return this.service.findPaginated(paginateDto);
  }

  @Mutation(() => GreaseCostRule, { name: 'createGreaseCostRule' })
  async createGreaseCostRule(@Args('createGreaseCostRule') input: CreateGreaseCostRuleInput) {
    return this.service.create(input);
  }

  @Mutation(() => GreaseCostRule, { name: 'updateGreaseCostRule' })
  async updateGreaseCostRule(@Args('updateGreaseCostRule') input: UpdateGreaseCostRuleInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'removeGreaseCostRule' })
  async removeGreaseCostRule(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }
}
