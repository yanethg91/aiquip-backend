import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { DepreciationService } from './depreciation.service';
import { Depreciation } from './entities/depreciation.entity';
import { CreateDepreciationInput } from './dto/create-depreciation.input';
import { PaginateDTO } from '@ai-package/nest-common';
import { DepreciationDto } from './dto/depreciation.dto';
import { DepreciationPaginationDtoOut } from './dto/pagination-equipment.dto';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';

@Resolver(() => Depreciation)
export class DepreciationResolver {
  constructor(
    private readonly service: DepreciationService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => DepreciationPaginationDtoOut)
  async getDepreciation(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<DepreciationPaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => Depreciation)
  async findOne(
    @Args('id', { type: () => String })
    id: string,
  ): Promise<Depreciation> {
    return await this.service.findOne(id);
  }

  @Mutation(() => DepreciationDto)
  async createDepreciation(
    @Args('createDepreciation')
    depreciationInput: CreateDepreciationInput,
  ): Promise<DepreciationDto> {
    return this.mapper.map(
      await this.service.createDepreciation(depreciationInput),
      Depreciation,
      DepreciationDto,
    );
  }

  @Mutation(() => Boolean)
  async removeDepreciation(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    await this.service.remove(input);
    return true;
  }
}
