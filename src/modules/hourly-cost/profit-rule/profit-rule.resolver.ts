import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { ProfitRule } from './profit-rule.entity';
import { ProfitRuleService } from './profit-rule.service';
import { CreateProfitRuleInput, UpdateProfitRuleInput } from './profit-rule.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('ProfitRulePage')
export class ProfitRulePage {
  @Field(() => Int)
  count: number;

  @Field(() => [ProfitRule], { nullable: 'items' })
  items: ProfitRule[];
}

@Resolver(() => ProfitRule)
export class ProfitRuleResolver {
  constructor(private readonly service: ProfitRuleService) {}


  @Query(() => ProfitRulePage, { name: 'getProfitRule' })
  async getProfitRule(@Args('paginateDto', { nullable: true }) paginateDto?: PaginateDTO) {
    return this.service.findPaginated(paginateDto);
  }

  @Mutation(() => ProfitRule, { name: 'createProfitRule' })
  async createProfitRule(@Args('createProfitRule') input: CreateProfitRuleInput) {
    return this.service.create(input);
  }

  @Mutation(() => ProfitRule, { name: 'updateProfitRule' })
  async updateProfitRule(@Args('updateProfitRule') input: UpdateProfitRuleInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'removeProfitRule' })
  async removeProfitRule(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }
}
