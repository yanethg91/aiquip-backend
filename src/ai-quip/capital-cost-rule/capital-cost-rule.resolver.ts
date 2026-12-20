import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { CapitalCostRule } from './entities/capital-cost-rule.entity';
import { CapitalCostRuleService } from './capital-cost-rule.service';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { CapitalCostRulePaginationDtoOut } from './dto/pagination-capital-cost-rule.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { CapitalCostRuleDto } from './dto/capital-cost-rule.dto';
import { CreateCapitalCostRuleInput } from './dto/create-capital-cost-rule.input';
import { UpdateCapitalCostRuleInput } from './dto/update-capital-cost-rule.input';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => CapitalCostRule)
export class CapitalCostRuleResolver {
  constructor(
    private readonly service: CapitalCostRuleService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => CapitalCostRulePaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('capital_cost_rule_list')
  async getCapitalCostRule(
    @Args('paginateDto') pagination: PaginateDTO,
  ): Promise<CapitalCostRulePaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => CapitalCostRule)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('capital_cost_rule_one')
  async findOneCapitalCostRule(
    @Args('id', { type: () => String }) id: string,
  ): Promise<CapitalCostRule> {
    return await this.service.findOne(id);
  }

  @Mutation(() => CapitalCostRuleDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('capital_cost_rule_create')
  async createCapitalCostRule(
    @Args('createCapitalCostRule') input: CreateCapitalCostRuleInput,
  ): Promise<CapitalCostRuleDto> {
    return this.mapper.map(
      await this.service.createCapitalCostRule(input),
      CapitalCostRule,
      CapitalCostRuleDto,
    );
  }

  @Mutation(() => CapitalCostRuleDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('capital_cost_rule_update')
  async updateCapitalCostRule(
    @Args('updateCapitalCostRule') input: UpdateCapitalCostRuleInput,
  ): Promise<CapitalCostRuleDto> {
    return this.mapper.map(
      await this.service.updateCapitalCostRule(input),
      CapitalCostRule,
      CapitalCostRuleDto,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('capital_cost_rule_delete')
  async removeCapitalCostRule(
    @Args('ids', { type: () => [String] }) input: string[],
  ): Promise<boolean> {
    await this.service.removeCapitalCostRule(input);
    return true;
  }
}
