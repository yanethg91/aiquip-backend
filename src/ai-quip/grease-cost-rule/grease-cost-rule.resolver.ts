import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { GreaseCostRule } from './entities/grease-cost-rule.entity';
import { GreaseCostRuleService } from './grease-cost-rule.service';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { GreaseCostRulePaginationDtoOut } from './dto/pagination-grease-cost-rule.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { GreaseCostRuleDto } from './dto/grease-cost-rule.dto';
import { CreateGreaseCostRuleInput } from './dto/create-grease-cost-rule.input';
import { UpdateGreaseCostRuleInput } from './dto/update-grease-cost-rule.input';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => GreaseCostRule)
export class GreaseCostRuleResolver {
  constructor(
    private readonly service: GreaseCostRuleService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => GreaseCostRulePaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('grease_cost_rule_list')
  async getGreaseCostRule(
    @Args('paginateDto') pagination: PaginateDTO,
  ): Promise<GreaseCostRulePaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => GreaseCostRule)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('grease_cost_rule_one')
  async findOneGreaseCostRule(
    @Args('id', { type: () => String }) id: string,
  ): Promise<GreaseCostRule> {
    return await this.service.findOne(id);
  }

  @Mutation(() => GreaseCostRuleDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('grease_cost_rule_create')
  async createGreaseCostRule(
    @Args('createGreaseCostRule') input: CreateGreaseCostRuleInput,
  ): Promise<GreaseCostRuleDto> {
    return this.mapper.map(
      await this.service.createGreaseCostRule(input),
      GreaseCostRule,
      GreaseCostRuleDto,
    );
  }

  @Mutation(() => GreaseCostRuleDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('grease_cost_rule_update')
  async updateGreaseCostRule(
    @Args('updateGreaseCostRule') input: UpdateGreaseCostRuleInput,
  ): Promise<GreaseCostRuleDto> {
    return this.mapper.map(
      await this.service.updateGreaseCostRule(input),
      GreaseCostRule,
      GreaseCostRuleDto,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('grease_cost_rule_delete')
  async removeGreaseCostRule(
    @Args('ids', { type: () => [String] }) input: string[],
  ): Promise<boolean> {
    await this.service.removeGreaseCostRule(input);
    return true;
  }
}
