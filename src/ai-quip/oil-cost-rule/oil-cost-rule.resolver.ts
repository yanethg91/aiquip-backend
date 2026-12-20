import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { OilCostRule } from './entities/oil-cost-rule.entity';
import { OilCostRuleService } from './oil-cost-rule.service';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { OilCostRulePaginationDtoOut } from './dto/pagination-oil-cost-rule.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { OilCostRuleDto } from './dto/oil-cost-rule.dto';
import { CreateOilCostRuleInput } from './dto/create-oil-cost-rule.input';
import { UpdateOilCostRuleInput } from './dto/update-oil-cost-rule.input';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => OilCostRule)
export class OilCostRuleResolver {
  constructor(
    private readonly service: OilCostRuleService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => OilCostRulePaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('oil_cost_rule_list')
  async getOilCostRule(
    @Args('paginateDto') pagination: PaginateDTO,
  ): Promise<OilCostRulePaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => OilCostRule)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('oil_cost_rule_one')
  async findOneOilCostRule(
    @Args('id', { type: () => String }) id: string,
  ): Promise<OilCostRule> {
    return await this.service.findOne(id);
  }

  @Mutation(() => OilCostRuleDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('oil_cost_rule_create')
  async createOilCostRule(
    @Args('createOilCostRule') input: CreateOilCostRuleInput,
  ): Promise<OilCostRuleDto> {
    return this.mapper.map(
      await this.service.createOilCostRule(input),
      OilCostRule,
      OilCostRuleDto,
    );
  }

  @Mutation(() => OilCostRuleDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('oil_cost_rule_update')
  async updateOilCostRule(
    @Args('updateOilCostRule') input: UpdateOilCostRuleInput,
  ): Promise<OilCostRuleDto> {
    return this.mapper.map(
      await this.service.updateOilCostRule(input),
      OilCostRule,
      OilCostRuleDto,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('oil_cost_rule_delete')
  async removeOilCostRule(
    @Args('ids', { type: () => [String] }) input: string[],
  ): Promise<boolean> {
    await this.service.removeOilCostRule(input);
    return true;
  }
}
