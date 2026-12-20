import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { TaxRule } from './entities/tax-rule.entity';
import { TaxRuleService } from './tax-rule.service';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { TaxRulePaginationDtoOut } from './dto/pagination-tax-rule.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { TaxRuleDto } from './dto/tax-rule.dto';
import { CreateTaxRuleInput } from './dto/create-tax-rule.input';
import { UpdateTaxRuleInput } from './dto/update-tax-rule.input';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => TaxRule)
export class TaxRuleResolver {
  constructor(
    private readonly service: TaxRuleService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => TaxRulePaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('tax_rule_list')
  async getTaxRule(
    @Args('paginateDto') pagination: PaginateDTO,
  ): Promise<TaxRulePaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => TaxRule)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('tax_rule_one')
  async findOneTaxRule(
    @Args('id', { type: () => String }) id: string,
  ): Promise<TaxRule> {
    return await this.service.findOne(id);
  }

  @Mutation(() => TaxRuleDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('tax_rule_create')
  async createTaxRule(
    @Args('createTaxRule') input: CreateTaxRuleInput,
  ): Promise<TaxRuleDto> {
    return this.mapper.map(
      await this.service.createTaxRule(input),
      TaxRule,
      TaxRuleDto,
    );
  }

  @Mutation(() => TaxRuleDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('tax_rule_update')
  async updateTaxRule(
    @Args('updateTaxRule') input: UpdateTaxRuleInput,
  ): Promise<TaxRuleDto> {
    return this.mapper.map(
      await this.service.updateTaxRule(input),
      TaxRule,
      TaxRuleDto,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('tax_rule_delete')
  async removeTaxRule(
    @Args('ids', { type: () => [String] }) input: string[],
  ): Promise<boolean> {
    await this.service.removeTaxRule(input);
    return true;
  }
}
