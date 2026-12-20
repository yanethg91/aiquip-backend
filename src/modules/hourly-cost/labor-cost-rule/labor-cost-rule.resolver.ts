import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { LaborCostRule } from './labor-cost-rule.entity';
import { LaborCostRuleService } from './labor-cost-rule.service';
import { CreateLaborCostRuleInput, UpdateLaborCostRuleInput } from './labor-cost-rule.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('LaborCostRulePage')
export class LaborCostRulePage {
  @Field(() => Int)
  count: number;

  @Field(() => [LaborCostRule], { nullable: 'items' })
  items: LaborCostRule[];
}

@Resolver(() => LaborCostRule)
export class LaborCostRuleResolver {
  constructor(private readonly service: LaborCostRuleService) {}


  @Query(() => LaborCostRulePage, { name: 'getLaborCostRule' })
  async getLaborCostRule(@Args('paginateDto', { nullable: true }) paginateDto?: PaginateDTO) {
    return this.service.findPaginated(paginateDto);
  }

  @Mutation(() => LaborCostRule, { name: 'createLaborCostRule' })
  async createLaborCostRule(@Args('createLaborCostRule') input: CreateLaborCostRuleInput) {
    return this.service.create(input);
  }

  @Mutation(() => LaborCostRule, { name: 'updateLaborCostRule' })
  async updateLaborCostRule(@Args('updateLaborCostRule') input: UpdateLaborCostRuleInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'removeLaborCostRule' })
  async removeLaborCostRule(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }
}
