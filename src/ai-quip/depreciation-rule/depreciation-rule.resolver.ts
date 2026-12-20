import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { DepreciationRule } from './entities/depreciation-rule.entity';
import { DepreciationRuleService } from './depreciation-rule.service';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { DepreciationRulePaginationDtoOut } from './dto/pagination-depreciation-rule.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { DepreciationRuleDto } from './dto/depreciation-rule.dto';
import { CreateDepreciationRuleInput } from './dto/create-depreciation-rule.input';
import { UpdateDepreciationRuleInput } from './dto/update-depreciation-rule.input';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => DepreciationRule)
export class DepreciationRuleResolver {
  constructor(
    private readonly service: DepreciationRuleService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => DepreciationRulePaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('depreciation_rule_list')
  async getDepreciationRule(
    @Args('paginateDto') pagination: PaginateDTO,
  ): Promise<DepreciationRulePaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => DepreciationRule)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('depreciation_rule_one')
  async findOneDepreciationRule(
    @Args('id', { type: () => String }) id: string,
  ): Promise<DepreciationRule> {
    return await this.service.findOne(id);
  }

  @Mutation(() => DepreciationRuleDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('depreciation_rule_create')
  async createDepreciationRule(
    @Args('createDepreciationRule') input: CreateDepreciationRuleInput,
  ): Promise<DepreciationRuleDto> {
    return this.mapper.map(
      await this.service.createDepreciationRule(input),
      DepreciationRule,
      DepreciationRuleDto,
    );
  }

  @Mutation(() => DepreciationRuleDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('depreciation_rule_update')
  async updateDepreciationRule(
    @Args('updateDepreciationRule') input: UpdateDepreciationRuleInput,
  ): Promise<DepreciationRuleDto> {
    return this.mapper.map(
      await this.service.updateDepreciationRule(input),
      DepreciationRule,
      DepreciationRuleDto,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('depreciation_rule_delete')
  async removeDepreciationRule(
    @Args('ids', { type: () => [String] }) input: string[],
  ): Promise<boolean> {
    await this.service.removeDepreciationRule(input);
    return true;
  }
}
