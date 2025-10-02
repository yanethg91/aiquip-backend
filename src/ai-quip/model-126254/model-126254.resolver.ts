import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { Model126254 } from './entities/model-126254.entity';
import { Model126254Service } from './model-126254.service';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { Model126254PaginationDtoOut } from './dto/pagination-model-126254.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { Model126254Dto } from './dto/model-126254.dto';
import { CreateModel126254Input } from './dto/create-model-126254.input';
import { UpdateModel126254Input } from './dto/update-model-126254.input';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { Permissions } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => Model126254)
export class Model126254Resolver {
  constructor(
    private readonly service: Model126254Service,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => Model126254PaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @Permissions('model_125254_list')
  async getModel126254(
    @Args('paginateDto')
    pagination: PaginateDTO,
  ): Promise<Model126254PaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => Model126254)
  @UseGuards(PermissionsGuard)
  @Permissions('model_125254_one')
  async findOneModel126254(
    @Args('id', { type: () => String })
    id: string,
  ): Promise<Model126254> {
    return await this.service.findOne(id);
  }

  @Mutation(() => Model126254Dto)
  @UseGuards(PermissionsGuard)
  @Permissions('model_125254_create')
  async createModel126254(
    @Args('createModel126254')
    model126254Input: CreateModel126254Input,
  ): Promise<Model126254Dto> {
    return this.mapper.map(
      await this.service.createModel126254(model126254Input),
      Model126254,
      Model126254Dto,
    );
  }

  @Mutation(() => Model126254Dto)
  @UseGuards(PermissionsGuard)
  @Permissions('model_125254_update')
  async updateModel126254(
    @Args('updateModel126254')
    model126254Input: UpdateModel126254Input,
  ): Promise<Model126254Dto> {
    return this.mapper.map(
      await this.service.updateModel126254(model126254Input),
      Model126254,
      Model126254Dto,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @Permissions('model_125254_delete')
  async removeModel126254(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    return await this.service.removeModel125254(input);
  }
}
