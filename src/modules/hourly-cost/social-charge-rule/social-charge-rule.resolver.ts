import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { SocialChargeRule } from './social-charge-rule.entity';
import { SocialChargeRuleService } from './social-charge-rule.service';
import { CreateSocialChargeRuleInput, UpdateSocialChargeRuleInput } from './social-charge-rule.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('SocialChargeRulePage')
export class SocialChargeRulePage {
  @Field(() => Int)
  count: number;

  @Field(() => [SocialChargeRule], { nullable: 'items' })
  items: SocialChargeRule[];
}

@Resolver(() => SocialChargeRule)
export class SocialChargeRuleResolver {
  constructor(private readonly service: SocialChargeRuleService) {}


  @Query(() => SocialChargeRulePage, { name: 'getSocialChargeRule' })
  async getSocialChargeRule(@Args('paginateDto', { nullable: true }) paginateDto?: PaginateDTO) {
    return this.service.findPaginated(paginateDto);
  }

  @Mutation(() => SocialChargeRule, { name: 'createSocialChargeRule' })
  async createSocialChargeRule(@Args('createSocialChargeRule') input: CreateSocialChargeRuleInput) {
    return this.service.create(input);
  }

  @Mutation(() => SocialChargeRule, { name: 'updateSocialChargeRule' })
  async updateSocialChargeRule(@Args('updateSocialChargeRule') input: UpdateSocialChargeRuleInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'removeSocialChargeRule' })
  async removeSocialChargeRule(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }
}
