import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { RepairRule } from './repair-rule.entity';
import { RepairRuleService } from './repair-rule.service';
import { CreateRepairRuleInput, UpdateRepairRuleInput } from './repair-rule.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('RepairRulePage')
export class RepairRulePage {
  @Field(() => Int)
  count: number;

  @Field(() => [RepairRule], { nullable: 'items' })
  items: RepairRule[];
}

@Resolver(() => RepairRule)
export class RepairRuleResolver {
  constructor(private readonly service: RepairRuleService) {}


  @Query(() => RepairRulePage, { name: 'getRepairRule' })
  async getRepairRule(@Args('paginateDto', { nullable: true }) paginateDto?: PaginateDTO) {
    return this.service.findPaginated(paginateDto);
  }

  @Mutation(() => RepairRule, { name: 'createRepairRule' })
  async createRepairRule(@Args('createRepairRule') input: CreateRepairRuleInput) {
    return this.service.create(input);
  }

  @Mutation(() => RepairRule, { name: 'updateRepairRule' })
  async updateRepairRule(@Args('updateRepairRule') input: UpdateRepairRuleInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'removeRepairRule' })
  async removeRepairRule(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }
}
