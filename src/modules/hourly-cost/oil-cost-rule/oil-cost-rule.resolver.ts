import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { OilCostRule } from './oil-cost-rule.entity';
import { OilCostRuleService } from './oil-cost-rule.service';
import { CreateOilCostRuleInput, UpdateOilCostRuleInput } from './oil-cost-rule.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('OilCostRulePage')
export class OilCostRulePage {
  @Field(() => Int)
  count: number;

  @Field(() => [OilCostRule], { nullable: 'items' })
  items: OilCostRule[];
}

@Resolver(() => OilCostRule)
export class OilCostRuleResolver {
  constructor(private readonly service: OilCostRuleService) {}


  @Query(() => OilCostRulePage, { name: 'getOilCostRule' })
  async getOilCostRule(@Args('paginateDto', { nullable: true }) paginateDto?: PaginateDTO) {
    return this.service.findPaginated(paginateDto);
  }

  @Mutation(() => OilCostRule, { name: 'createOilCostRule' })
  async createOilCostRule(@Args('createOilCostRule') input: CreateOilCostRuleInput) {
    return this.service.create(input);
  }

  @Mutation(() => OilCostRule, { name: 'updateOilCostRule' })
  async updateOilCostRule(@Args('updateOilCostRule') input: UpdateOilCostRuleInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'removeOilCostRule' })
  async removeOilCostRule(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }
}
