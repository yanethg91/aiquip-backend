import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { Oil } from './entities/oil.entity';
import { OilService } from './oil.service';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { OilPaginationDtoOut } from './dto/pagination-oil.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { OilDto } from './dto/oil.dto';
import { CreateOilInput } from './dto/create-oil.input';
import { UpdateOilInput } from './dto/update-oil.input';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => Oil)
export class OilResolver {
  constructor(
    private readonly service: OilService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => OilPaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('oil_list')
  async getOil(
    @Args('paginateDto')
    pagination: PaginateDTO,
  ): Promise<OilPaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => Oil)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('oil_one')
  async findOneOil(
    @Args('id', { type: () => String })
    id: string,
  ): Promise<Oil> {
    return await this.service.findOne(id);
  }

  @Mutation(() => OilDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('oil_create')
  async createOil(
    @Args('createOil')
    oilInput: CreateOilInput,
  ): Promise<OilDto> {
    return this.mapper.map(await this.service.createOil(oilInput), Oil, OilDto);
  }

  @Mutation(() => OilDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('oil_update')
  async updateOil(
    @Args('updateOil')
    oilInput: UpdateOilInput,
  ): Promise<OilDto> {
    return this.mapper.map(await this.service.updateOil(oilInput), Oil, OilDto);
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('oil_delete')
  async removeOil(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    await this.service.removeOil(input);
    return true;
  }
}
