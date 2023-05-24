import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { EngineTypeService } from './engine-type.service';
import { EngineType } from './entities/engine-type.entity';
import { CreateEngineTypeInput } from './dto/create-engine-type.input';
import { UpdateEngineTypeInput } from './dto/update-engine-type.input';
import { EngineTypeDto } from './dto/engine-type.dto';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { EngineTypePaginationDtoOut } from './dto/pagination-engine-type.dto';
import { PaginateDTO } from 'src/config/pagination/dto/paginate.dto';

@Resolver(() => EngineType)
export class EngineTypeResolver {
  constructor(
    private readonly service: EngineTypeService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => EngineTypePaginationDtoOut)
  async getEngineType(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<EngineTypePaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  //@Query(() => EngineType, { name: 'enginetype' })
  //findOne(@Args('id', { type: () => Int }) id: number) {
  //  return this.enginetypeService.findOne(id);
  //}

  @Mutation(() => EngineTypeDto)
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
  async removeEngineType(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    await this.service.remove(input);
    return true;
  }
}
