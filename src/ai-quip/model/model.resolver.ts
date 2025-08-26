import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { ModelService } from './model.service';
import { Model } from './entities/model.entity';
import { CreateModelInput } from './dto/create-model.input';
import { UpdateModelInput } from './dto/update-model.input';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { PaginateDTO } from '@ai-package/nest-common';
import { ModelDto } from './dto/model.dto';
import { ModelPaginationDtoOut } from './dto/pagination-model.dto';

@Resolver(() => Model)
export class ModelResolver {
  constructor(
    private readonly service: ModelService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => ModelPaginationDtoOut)
  async getModel(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<ModelPaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  //@Query(() => Model, { name: 'modeld' })
  //findOne(@Args('id', { type: () => Int }) id: number) {
  //  return this.ModelService.findOne(id);
  //}

  @Query(() => String, { nullable: true })
  getModelCodeByName(@Args('name') name: string): Promise<string> {
    return this.service.getModelCodeByName(name);
  }

  @Query(() => ModelPaginationDtoOut, { name: 'findAllByBrandId' })
  findAllByBrandId(
    @Args('paginationDto') pagination: PaginateDTO,
    @Args('brandId', { type: () => String }) brandId: string,
  ): Promise<ModelPaginationDtoOut> {
    return this.service.findAllByBrandId(pagination, brandId);
  }

  @Mutation(() => ModelDto)
  async createModel(
    @Args('createModel')
    modelInput: CreateModelInput,
  ): Promise<ModelDto> {
    return this.mapper.map(
      await this.service.createModel(modelInput),
      Model,
      ModelDto,
    );
  }

  @Mutation(() => ModelDto)
  async updateModel(
    @Args('updateModel')
    modelInput: UpdateModelInput,
  ): Promise<ModelDto> {
    return this.mapper.map(
      await this.service.updateModel(modelInput),
      Model,
      ModelDto,
    );
  }

  @Mutation(() => Boolean)
  async removeModel(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    await this.service.remove(input);
    return true;
  }
}
