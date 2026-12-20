import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { RepairRule } from './entities/repair-rule.entity';
import { RepairRuleService } from './repair-rule.service';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { RepairRulePaginationDtoOut } from './dto/pagination-repair-rule.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { RepairRuleDto } from './dto/repair-rule.dto';
import { CreateRepairRuleInput } from './dto/create-repair-rule.input';
import { UpdateRepairRuleInput } from './dto/update-repair-rule.input';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => RepairRule)
export class RepairRuleResolver {
  constructor(
    private readonly service: RepairRuleService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => RepairRulePaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('repair_rule_list')
  async getRepairRule(
    @Args('paginateDto') pagination: PaginateDTO,
  ): Promise<RepairRulePaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => RepairRule)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('repair_rule_one')
  async findOneRepairRule(
    @Args('id', { type: () => String }) id: string,
  ): Promise<RepairRule> {
    return await this.service.findOne(id);
  }

  @Mutation(() => RepairRuleDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('repair_rule_create')
  async createRepairRule(
    @Args('createRepairRule') input: CreateRepairRuleInput,
  ): Promise<RepairRuleDto> {
    return this.mapper.map(
      await this.service.createRepairRule(input),
      RepairRule,
      RepairRuleDto,
    );
  }

  @Mutation(() => RepairRuleDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('repair_rule_update')
  async updateRepairRule(
    @Args('updateRepairRule') input: UpdateRepairRuleInput,
  ): Promise<RepairRuleDto> {
    return this.mapper.map(
      await this.service.updateRepairRule(input),
      RepairRule,
      RepairRuleDto,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('repair_rule_delete')
  async removeRepairRule(
    @Args('ids', { type: () => [String] }) input: string[],
  ): Promise<boolean> {
    await this.service.removeRepairRule(input);
    return true;
  }
}
