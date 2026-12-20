import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { ProfitRule } from './entities/profit-rule.entity';
import { ProfitRuleService } from './profit-rule.service';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { ProfitRulePaginationDtoOut } from './dto/pagination-profit-rule.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { ProfitRuleDto } from './dto/profit-rule.dto';
import { CreateProfitRuleInput } from './dto/create-profit-rule.input';
import { UpdateProfitRuleInput } from './dto/update-profit-rule.input';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => ProfitRule)
export class ProfitRuleResolver {
  constructor(
    private readonly service: ProfitRuleService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => ProfitRulePaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('profit_rule_list')
  async getProfitRule(
    @Args('paginateDto') pagination: PaginateDTO,
  ): Promise<ProfitRulePaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => ProfitRule)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('profit_rule_one')
  async findOneProfitRule(
    @Args('id', { type: () => String }) id: string,
  ): Promise<ProfitRule> {
    return await this.service.findOne(id);
  }

  @Mutation(() => ProfitRuleDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('profit_rule_create')
  async createProfitRule(
    @Args('createProfitRule') input: CreateProfitRuleInput,
  ): Promise<ProfitRuleDto> {
    return this.mapper.map(
      await this.service.createProfitRule(input),
      ProfitRule,
      ProfitRuleDto,
    );
  }

  @Mutation(() => ProfitRuleDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('profit_rule_update')
  async updateProfitRule(
    @Args('updateProfitRule') input: UpdateProfitRuleInput,
  ): Promise<ProfitRuleDto> {
    return this.mapper.map(
      await this.service.updateProfitRule(input),
      ProfitRule,
      ProfitRuleDto,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('profit_rule_delete')
  async removeProfitRule(
    @Args('ids', { type: () => [String] }) input: string[],
  ): Promise<boolean> {
    await this.service.removeProfitRule(input);
    return true;
  }
}
