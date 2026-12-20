import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { PriceParameter } from './entities/price-parameter.entity';
import { PriceParameterService } from './price-parameter.service';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { PriceParameterPaginationDtoOut } from './dto/pagination-price-parameter.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { PriceParameterDto } from './dto/price-parameter.dto';
import { CreatePriceParameterInput } from './dto/create-price-parameter.input';
import { UpdatePriceParameterInput } from './dto/update-price-parameter.input';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => PriceParameter)
export class PriceParameterResolver {
  constructor(
    private readonly service: PriceParameterService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => PriceParameterPaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('price_parameter_list')
  async getPriceParameter(
    @Args('paginateDto') pagination: PaginateDTO,
  ): Promise<PriceParameterPaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => PriceParameter)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('price_parameter_one')
  async findOnePriceParameter(
    @Args('id', { type: () => String }) id: string,
  ): Promise<PriceParameter> {
    return await this.service.findOne(id);
  }

  @Mutation(() => PriceParameterDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('price_parameter_create')
  async createPriceParameter(
    @Args('createPriceParameter') input: CreatePriceParameterInput,
  ): Promise<PriceParameterDto> {
    return this.mapper.map(
      await this.service.createPriceParameter(input),
      PriceParameter,
      PriceParameterDto,
    );
  }

  @Mutation(() => PriceParameterDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('price_parameter_update')
  async updatePriceParameter(
    @Args('updatePriceParameter') input: UpdatePriceParameterInput,
  ): Promise<PriceParameterDto> {
    return this.mapper.map(
      await this.service.updatePriceParameter(input),
      PriceParameter,
      PriceParameterDto,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('price_parameter_delete')
  async removePriceParameter(
    @Args('ids', { type: () => [String] }) input: string[],
  ): Promise<boolean> {
    await this.service.removePriceParameter(input);
    return true;
  }
}
