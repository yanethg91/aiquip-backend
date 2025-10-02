import { Args, Query, Resolver } from '@nestjs/graphql';
import { UomSystemService } from './uom-system.service';
import { UomSystem } from './entities/uom-system.entity';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { UomSystemPaginationDtoOut } from './dto/pagination-uom-system.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { UomSystemDto } from './dto/uom-system.dto';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { Permissions } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => UomSystem)
export class UomSystemResolver {
  constructor(
    private readonly service: UomSystemService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => UomSystemPaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @Permissions('uom_system_list')
  async getUomSystem(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<UomSystemPaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => UomSystemDto)
  @UseGuards(PermissionsGuard)
  @Permissions('uom_system_one')
  async findOne(
    @Args('id', { type: () => String })
    id: string,
  ): Promise<UomSystemDto> {
    return await this.service.findOne(id);
  }

  @Query(() => UomSystem)
  @UseGuards(PermissionsGuard)
  @Permissions('uom_system_one')
  async getOneUomSystem(
    @Args('id', { type: () => String })
    id: string,
  ): Promise<UomSystem> {
    return await this.service.getOneUomSystem(id);
  }
}
