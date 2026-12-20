import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { SalaryScale } from './entities/salary-scale.entity';
import { SalaryScaleService } from './salary-scale.service';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { SalaryScalePaginationDtoOut } from './dto/pagination-salary-scale.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { SalaryScaleDto } from './dto/salary-scale.dto';
import { CreateSalaryScaleInput } from './dto/create-salary-scale.input';
import { UpdateSalaryScaleInput } from './dto/update-salary-scale.input';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => SalaryScale)
export class SalaryScaleResolver {
  constructor(
    private readonly service: SalaryScaleService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => SalaryScalePaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('salary_scale_list')
  async getSalaryScale(
    @Args('paginateDto') pagination: PaginateDTO,
  ): Promise<SalaryScalePaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => SalaryScale)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('salary_scale_one')
  async findOneSalaryScale(
    @Args('id', { type: () => String }) id: string,
  ): Promise<SalaryScale> {
    return await this.service.findOne(id);
  }

  @Mutation(() => SalaryScaleDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('salary_scale_create')
  async createSalaryScale(
    @Args('createSalaryScale') input: CreateSalaryScaleInput,
  ): Promise<SalaryScaleDto> {
    return this.mapper.map(
      await this.service.createSalaryScale(input),
      SalaryScale,
      SalaryScaleDto,
    );
  }

  @Mutation(() => SalaryScaleDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('salary_scale_update')
  async updateSalaryScale(
    @Args('updateSalaryScale') input: UpdateSalaryScaleInput,
  ): Promise<SalaryScaleDto> {
    return this.mapper.map(
      await this.service.updateSalaryScale(input),
      SalaryScale,
      SalaryScaleDto,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('salary_scale_delete')
  async removeSalaryScale(
    @Args('ids', { type: () => [String] }) input: string[],
  ): Promise<boolean> {
    await this.service.removeSalaryScale(input);
    return true;
  }
}
