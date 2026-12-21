import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { EngineTypeService } from './engine-type.service';
import { EngineType } from './entities/engine-type.entity';
import { CreateEngineTypeInput } from './dto/create-engine-type.input';
import { UpdateEngineTypeInput } from './dto/update-engine-type.input';
import { EngineTypeDto } from './dto/engine-type.dto';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { EngineTypePaginationDtoOut } from './dto/pagination-engine-type.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => EngineType)
export class EngineTypeResolver {
  constructor(
    private readonly service: EngineTypeService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => EngineTypePaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('engine_type_list')
  async getEngineType(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<EngineTypePaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  //@Query(() => EngineType, { name: 'enginetype' })
  //findOne(@Args('id', { type: () => Int }) id: string) {
  //  return this.enginetypeService.findOne(id);
  //}

  @Mutation(() => EngineTypeDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('engine_type_create')
  async createEngineType(
    @Args('createEngineType')
    enginetypeInput: CreateEngineTypeInput,
  ): Promise<EngineTypeDto> {
    return this.mapper.map(
      await this.service.createEngineType(enginetypeInput),
      EngineType,
      EngineTypeDto,
    );
  }

  @Mutation(() => EngineTypeDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('engine_type_update')
  async updateEngineType(
    @Args('updateEngineType')
    enginetypeInput: UpdateEngineTypeInput,
  ): Promise<EngineTypeDto> {
    return this.mapper.map(
      await this.service.updateEngineType(enginetypeInput),
      EngineType,
      EngineTypeDto,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('engine_type_delete')
  async removeEngineType(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    return await this.service.remove(input);
  }
}
