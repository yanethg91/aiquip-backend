import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { SocialChargeRule } from './entities/social-charge-rule.entity';
import { SocialChargeRuleService } from './social-charge-rule.service';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { SocialChargeRulePaginationDtoOut } from './dto/pagination-social-charge-rule.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { SocialChargeRuleDto } from './dto/social-charge-rule.dto';
import { CreateSocialChargeRuleInput } from './dto/create-social-charge-rule.input';
import { UpdateSocialChargeRuleInput } from './dto/update-social-charge-rule.input';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => SocialChargeRule)
export class SocialChargeRuleResolver {
  constructor(
    private readonly service: SocialChargeRuleService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => SocialChargeRulePaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('social_charge_rule_list')
  async getSocialChargeRule(
    @Args('paginateDto') pagination: PaginateDTO,
  ): Promise<SocialChargeRulePaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => SocialChargeRule)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('social_charge_rule_one')
  async findOneSocialChargeRule(
    @Args('id', { type: () => String }) id: string,
  ): Promise<SocialChargeRule> {
    return await this.service.findOne(id);
  }

  @Mutation(() => SocialChargeRuleDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('social_charge_rule_create')
  async createSocialChargeRule(
    @Args('createSocialChargeRule') input: CreateSocialChargeRuleInput,
  ): Promise<SocialChargeRuleDto> {
    return this.mapper.map(
      await this.service.createSocialChargeRule(input),
      SocialChargeRule,
      SocialChargeRuleDto,
    );
  }

  @Mutation(() => SocialChargeRuleDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('social_charge_rule_update')
  async updateSocialChargeRule(
    @Args('updateSocialChargeRule') input: UpdateSocialChargeRuleInput,
  ): Promise<SocialChargeRuleDto> {
    return this.mapper.map(
      await this.service.updateSocialChargeRule(input),
      SocialChargeRule,
      SocialChargeRuleDto,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('social_charge_rule_delete')
  async removeSocialChargeRule(
    @Args('ids', { type: () => [String] }) input: string[],
  ): Promise<boolean> {
    await this.service.removeSocialChargeRule(input);
    return true;
  }
}
