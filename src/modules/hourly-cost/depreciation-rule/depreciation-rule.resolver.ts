import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { DepreciationRule } from './depreciation-rule.entity';
import { DepreciationRuleService } from './depreciation-rule.service';
import { CreateDepreciationRuleInput, UpdateDepreciationRuleInput } from './depreciation-rule.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('DepreciationRulePage')
export class DepreciationRulePage {
  @Field(() => Int)
  count: number;

  @Field(() => [DepreciationRule], { nullable: 'items' })
  items: DepreciationRule[];
}

@Resolver(() => DepreciationRule)
export class DepreciationRuleResolver {
  constructor(private readonly service: DepreciationRuleService) {}


  @Query(() => DepreciationRulePage, { name: 'getDepreciationRule' })
  async getDepreciationRule(@Args('paginateDto', { nullable: true }) paginateDto?: PaginateDTO) {
    return this.service.findPaginated(paginateDto);
  }

  @Mutation(() => DepreciationRule, { name: 'createDepreciationRule' })
  async createDepreciationRule(@Args('createDepreciationRule') input: CreateDepreciationRuleInput) {
    return this.service.create(input);
  }

  @Mutation(() => DepreciationRule, { name: 'updateDepreciationRule' })
  async updateDepreciationRule(@Args('updateDepreciationRule') input: UpdateDepreciationRuleInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'removeDepreciationRule' })
  async removeDepreciationRule(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }
}
