import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { FuelCostRule } from './entities/fuel-cost-rule.entity';
import { FuelCostRuleService } from './fuel-cost-rule.service';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { FuelCostRulePaginationDtoOut } from './dto/pagination-fuel-cost-rule.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { FuelCostRuleDto } from './dto/fuel-cost-rule.dto';
import { CreateFuelCostRuleInput } from './dto/create-fuel-cost-rule.input';
import { UpdateFuelCostRuleInput } from './dto/update-fuel-cost-rule.input';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => FuelCostRule)
export class FuelCostRuleResolver {
  constructor(
    private readonly service: FuelCostRuleService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => FuelCostRulePaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('fuel_cost_rule_list')
  async getFuelCostRule(
    @Args('paginateDto') pagination: PaginateDTO,
  ): Promise<FuelCostRulePaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => FuelCostRule)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('fuel_cost_rule_one')
  async findOneFuelCostRule(
    @Args('id', { type: () => String }) id: string,
  ): Promise<FuelCostRule> {
    return await this.service.findOne(id);
  }

  @Mutation(() => FuelCostRuleDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('fuel_cost_rule_create')
  async createFuelCostRule(
    @Args('createFuelCostRule') input: CreateFuelCostRuleInput,
  ): Promise<FuelCostRuleDto> {
    return this.mapper.map(
      await this.service.createFuelCostRule(input),
      FuelCostRule,
      FuelCostRuleDto,
    );
  }

  @Mutation(() => FuelCostRuleDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('fuel_cost_rule_update')
  async updateFuelCostRule(
    @Args('updateFuelCostRule') input: UpdateFuelCostRuleInput,
  ): Promise<FuelCostRuleDto> {
    return this.mapper.map(
      await this.service.updateFuelCostRule(input),
      FuelCostRule,
      FuelCostRuleDto,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('fuel_cost_rule_delete')
  async removeFuelCostRule(
    @Args('ids', { type: () => [String] }) input: string[],
  ): Promise<boolean> {
    await this.service.removeFuelCostRule(input);
    return true;
  }
}
