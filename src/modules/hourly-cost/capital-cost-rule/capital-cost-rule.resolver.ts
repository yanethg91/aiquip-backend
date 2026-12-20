import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { CapitalCostRule } from './capital-cost-rule.entity';
import { CapitalCostRuleService } from './capital-cost-rule.service';
import { CreateCapitalCostRuleInput, UpdateCapitalCostRuleInput } from './capital-cost-rule.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('CapitalCostRulePage')
export class CapitalCostRulePage {
  @Field(() => Int)
  count: number;

  @Field(() => [CapitalCostRule], { nullable: 'items' })
  items: CapitalCostRule[];
}

@Resolver(() => CapitalCostRule)
export class CapitalCostRuleResolver {
  constructor(private readonly service: CapitalCostRuleService) {}


  @Query(() => CapitalCostRulePage, { name: 'getCapitalCostRule' })
  async getCapitalCostRule(@Args('paginateDto', { nullable: true }) paginateDto?: PaginateDTO) {
    return this.service.findPaginated(paginateDto);
  }

  @Mutation(() => CapitalCostRule, { name: 'createCapitalCostRule' })
  async createCapitalCostRule(@Args('createCapitalCostRule') input: CreateCapitalCostRuleInput) {
    return this.service.create(input);
  }

  @Mutation(() => CapitalCostRule, { name: 'updateCapitalCostRule' })
  async updateCapitalCostRule(@Args('updateCapitalCostRule') input: UpdateCapitalCostRuleInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'removeCapitalCostRule' })
  async removeCapitalCostRule(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }
}
