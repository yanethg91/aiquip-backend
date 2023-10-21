import { Args, Query, Resolver } from '@nestjs/graphql';
import { UomTypeService } from './uom-type.service';
import { UomType } from './entities/uom-type.entity';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { UomTypePaginationDtoOut } from './dto/pagination-uom-type.dto';
import { PaginateDTO } from '@ai-package/nest-common';

@Resolver(() => UomType)
export class UomTypeResolver {
  constructor(
    private readonly service: UomTypeService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => UomTypePaginationDtoOut)
  async getUomType(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<UomTypePaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => UomType)
  async getOneUomType(
    @Args('id', { type: () => String })
    id: string,
  ): Promise<UomType> {
    return await this.service.getOneUomType(id);
  }
}
