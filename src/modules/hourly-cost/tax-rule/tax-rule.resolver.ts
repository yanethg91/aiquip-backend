import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { TaxRule } from './tax-rule.entity';
import { TaxRuleService } from './tax-rule.service';
import { CreateTaxRuleInput, UpdateTaxRuleInput } from './tax-rule.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('TaxRulePage')
export class TaxRulePage {
  @Field(() => Int)
  count: number;

  @Field(() => [TaxRule], { nullable: 'items' })
  items: TaxRule[];
}

@Resolver(() => TaxRule)
export class TaxRuleResolver {
  constructor(private readonly service: TaxRuleService) {}


  @Query(() => TaxRulePage, { name: 'getTaxRule' })
  async getTaxRule(@Args('paginateDto', { nullable: true }) paginateDto?: PaginateDTO) {
    return this.service.findPaginated(paginateDto);
  }

  @Mutation(() => TaxRule, { name: 'createTaxRule' })
  async createTaxRule(@Args('createTaxRule') input: CreateTaxRuleInput) {
    return this.service.create(input);
  }

  @Mutation(() => TaxRule, { name: 'updateTaxRule' })
  async updateTaxRule(@Args('updateTaxRule') input: UpdateTaxRuleInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'removeTaxRule' })
  async removeTaxRule(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }
}
