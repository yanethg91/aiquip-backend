import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { SalaryGroup } from './entities/salary-group.entity';
import { SalaryGroupService } from './salary-group.service';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { SalaryGroupPaginationDtoOut } from './dto/pagination-salary-group.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { SalaryGroupDto } from './dto/salary-group.dto';
import { CreateSalaryGroupInput } from './dto/create-salary-group.input';
import { UpdateSalaryGroupInput } from './dto/update-salary-group.input';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => SalaryGroup)
export class SalaryGroupResolver {
  constructor(
    private readonly service: SalaryGroupService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => SalaryGroupPaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('salary_group_list')
  async getSalaryGroup(
    @Args('paginateDto') pagination: PaginateDTO,
  ): Promise<SalaryGroupPaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => SalaryGroup)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('salary_group_one')
  async findOneSalaryGroup(
    @Args('id', { type: () => String }) id: string,
  ): Promise<SalaryGroup> {
    return await this.service.findOne(id);
  }

  @Mutation(() => SalaryGroupDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('salary_group_create')
  async createSalaryGroup(
    @Args('createSalaryGroup') input: CreateSalaryGroupInput,
  ): Promise<SalaryGroupDto> {
    return this.mapper.map(
      await this.service.createSalaryGroup(input),
      SalaryGroup,
      SalaryGroupDto,
    );
  }

  @Mutation(() => SalaryGroupDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('salary_group_update')
  async updateSalaryGroup(
    @Args('updateSalaryGroup') input: UpdateSalaryGroupInput,
  ): Promise<SalaryGroupDto> {
    return this.mapper.map(
      await this.service.updateSalaryGroup(input),
      SalaryGroup,
      SalaryGroupDto,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('salary_group_delete')
  async removeSalaryGroup(
    @Args('ids', { type: () => [String] }) input: string[],
  ): Promise<boolean> {
    await this.service.removeSalaryGroup(input);
    return true;
  }
}
