import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { OilType } from './entities/oil-type.entity';
import { OilTypeService } from './oil-type.service';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { OilTypePaginationDtoOut } from './dto/pagination-oil-type.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { OilTypeDto } from './dto/oil-type.dto';
import { CreateOilTypeInput } from './dto/create-oil-type.input';
import { UpdateOilTypeInput } from './dto/update-oil-type.input';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => OilType)
export class OilTypeResolver {
  constructor(
    private readonly service: OilTypeService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => OilTypePaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('oil_type_list')
  async getOilType(
    @Args('paginateDto') pagination: PaginateDTO,
  ): Promise<OilTypePaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => OilType)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('oil_type_one')
  async findOneOilType(
    @Args('id', { type: () => String }) id: string,
  ): Promise<OilType> {
    return await this.service.findOne(id);
  }

  @Mutation(() => OilTypeDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('oil_type_create')
  async createOilType(
    @Args('createOilType') input: CreateOilTypeInput,
  ): Promise<OilTypeDto> {
    return this.mapper.map(
      await this.service.createOilType(input),
      OilType,
      OilTypeDto,
    );
  }

  @Mutation(() => OilTypeDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('oil_type_update')
  async updateOilType(
    @Args('updateOilType') input: UpdateOilTypeInput,
  ): Promise<OilTypeDto> {
    return this.mapper.map(
      await this.service.updateOilType(input),
      OilType,
      OilTypeDto,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('oil_type_delete')
  async removeOilType(
    @Args('ids', { type: () => [String] }) input: string[],
  ): Promise<boolean> {
    await this.service.removeOilType(input);
    return true;
  }
}
