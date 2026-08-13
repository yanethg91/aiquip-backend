import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { Coefficient } from './entities/coefficient.entity';
import { CoefficientService } from './coefficient.service';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { CoefficientPaginationDtoOut } from './dto/pagination-coefficient.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { CoefficientDto } from './dto/coefficient.dto';
import { CreateCoefficientInput } from './dto/create-coefficient.input';
import { UpdateCoefficientInput } from './dto/update-coefficient.input';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => Coefficient)
export class CoefficientResolver {
  constructor(
    private readonly service: CoefficientService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => CoefficientPaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('coefficient_list')
  async getCoefficient(
    @Args('paginateDto') pagination: PaginateDTO,
  ): Promise<CoefficientPaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => Coefficient)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('coefficient_one')
  async findOneCoefficient(
    @Args('id', { type: () => String }) id: string,
  ): Promise<Coefficient> {
    return await this.service.findOne(id);
  }

  @Mutation(() => CoefficientDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('coefficient_create')
  async createCoefficient(
    @Args('createCoefficient') input: CreateCoefficientInput,
  ): Promise<CoefficientDto> {
    return this.mapper.map(
      await this.service.createCoefficient(input),
      Coefficient,
      CoefficientDto,
    );
  }

  @Mutation(() => CoefficientDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('coefficient_update')
  async updateCoefficient(
    @Args('updateCoefficient') input: UpdateCoefficientInput,
  ): Promise<CoefficientDto> {
    return this.mapper.map(
      await this.service.updateCoefficient(input),
      Coefficient,
      CoefficientDto,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('coefficient_delete')
  async removeCoefficient(
    @Args('ids', { type: () => [String] }) input: string[],
  ): Promise<boolean> {
    await this.service.removeCoefficient(input);
    return true;
  }
}
