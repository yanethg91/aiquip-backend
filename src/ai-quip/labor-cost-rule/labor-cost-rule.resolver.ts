import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { LaborCostRule } from './entities/labor-cost-rule.entity';
import { LaborCostRuleService } from './labor-cost-rule.service';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { LaborCostRulePaginationDtoOut } from './dto/pagination-labor-cost-rule.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { LaborCostRuleDto } from './dto/labor-cost-rule.dto';
import { CreateLaborCostRuleInput } from './dto/create-labor-cost-rule.input';
import { UpdateLaborCostRuleInput } from './dto/update-labor-cost-rule.input';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => LaborCostRule)
export class LaborCostRuleResolver {
  constructor(
    private readonly service: LaborCostRuleService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => LaborCostRulePaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('labor_cost_rule_list')
  async getLaborCostRule(
    @Args('paginateDto') pagination: PaginateDTO,
  ): Promise<LaborCostRulePaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => LaborCostRule)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('labor_cost_rule_one')
  async findOneLaborCostRule(
    @Args('id', { type: () => String }) id: string,
  ): Promise<LaborCostRule> {
    return await this.service.findOne(id);
  }

  @Mutation(() => LaborCostRuleDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('labor_cost_rule_create')
  async createLaborCostRule(
    @Args('createLaborCostRule') input: CreateLaborCostRuleInput,
  ): Promise<LaborCostRuleDto> {
    return this.mapper.map(
      await this.service.createLaborCostRule(input),
      LaborCostRule,
      LaborCostRuleDto,
    );
  }

  @Mutation(() => LaborCostRuleDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('labor_cost_rule_update')
  async updateLaborCostRule(
    @Args('updateLaborCostRule') input: UpdateLaborCostRuleInput,
  ): Promise<LaborCostRuleDto> {
    return this.mapper.map(
      await this.service.updateLaborCostRule(input),
      LaborCostRule,
      LaborCostRuleDto,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('labor_cost_rule_delete')
  async removeLaborCostRule(
    @Args('ids', { type: () => [String] }) input: string[],
  ): Promise<boolean> {
    await this.service.removeLaborCostRule(input);
    return true;
  }
}
