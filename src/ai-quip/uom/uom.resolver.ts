import { Args, Float, Query, Resolver } from '@nestjs/graphql';
import { UomService } from './uom.service';
import { Uom } from './entities/uom.entity';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { UomPaginationDtoOut } from './dto/pagination-uom.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { UomDto } from './dto/uom.dto';
import { ConverterDimensionInput } from './dto/converter-dimension.input';
import { ConverterUomInput } from './dto/converter-uom.input';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => Uom)
export class UomResolver {
  constructor(
    private readonly service: UomService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => UomPaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('uom_list')
  async getUom(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<UomPaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => UomPaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('uom_list')
  async getUomByType(
    @Args('paginationDto') pagination: PaginateDTO,
    @Args('uomTypeId', { nullable: true }) uomTypeId?: string,
  ): Promise<UomPaginationDtoOut> {
    return await this.service.findAllPaginationByType(pagination, uomTypeId);
  }

  @Query(() => UomDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('uom_one')
  async getOneUom(
    @Args('id', { type: () => String })
    id: string,
  ): Promise<UomDto> {
    return await this.service.getOneUom(id);
  }

  @Query(() => Float, { name: 'convertTest' })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('uom_convert')
  async convertTest(
    @Args('coeficient', { type: () => Float }) coeficient: number,
    @Args('uomSource', { type: () => ConverterUomInput })
    uomSource: ConverterUomInput,
    @Args('uomTarget', { type: () => ConverterUomInput })
    uomTarget: ConverterUomInput,
    @Args('dimension', { type: () => ConverterDimensionInput })
    dimension: ConverterDimensionInput,
  ): Promise<number> {
    return this.service.convertir(coeficient, uomSource, uomTarget, dimension);
  }
}
