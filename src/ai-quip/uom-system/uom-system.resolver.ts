import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { UomSystemService } from './uom-system.service';
import { UomSystem } from './entities/uom-system.entity';
import { CreateUomSystemInput } from './dto/create-uom-system.input';
import { UpdateUomSystemInput } from './dto/update-uom-system.input';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { UomSystemPaginationDtoOut } from './dto/pagination-uom-system.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { UomSystemDto } from './dto/uom-system.dto';

@Resolver(() => UomSystem)
export class UomSystemResolver {
  constructor(
    private readonly service: UomSystemService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => UomSystemPaginationDtoOut)
  async getUomSystem(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<UomSystemPaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => UomSystemDto)
  async findOne(
    @Args('id', { type: () => String })
    id: string,
  ): Promise<UomSystemDto> {
    return await this.service.findOne(id);
  }

  @Query(() => UomSystem)
  async getOneUomSystem(
    @Args('id', { type: () => String })
    id: string,
  ): Promise<UomSystem> {
    return await this.service.getOneUomSystem(id);
  }
}
