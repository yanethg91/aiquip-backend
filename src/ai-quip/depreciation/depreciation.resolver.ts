import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { DepreciationService } from './depreciation.service';
import { Depreciation } from './entities/depreciation.entity';
import { CreateDepreciationInput } from './dto/create-depreciation.input';
import { PaginateDTO } from '@ai-package/nest-common';
import { DepreciationPaginationDtoOut } from './dto/pagination-equipment.dto';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';

@Resolver(() => Depreciation)
export class DepreciationResolver {
  constructor(
    private readonly service: DepreciationService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => DepreciationPaginationDtoOut, { name: 'getDepreciation' })
  async getDepreciation(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<DepreciationPaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => Depreciation, { name: 'findOne' })
  async findOne(
    @Args('id', { type: () => String })
    id: string,
  ): Promise<Depreciation> {
    return await this.service.findOne(id);
  }

  @Query(() => Depreciation)
  // eslint-disable-next-line @typescript-eslint/explicit-function-return-type
  async findOneByEquipmentId(
    @Args('equipmentId', { type: () => String }) equipmentId: string,
  ) {
    return await this.service.findByEquipmentId(equipmentId);
  }

  @Mutation(() => Boolean)
  async createDepreciation(
    @Args('createDepreciation')
    createDepreciation: CreateDepreciationInput,
  ): Promise<boolean> {
    /*
    return this.mapper.map(
      await this.service.createDepreciation(createDepreciation),
      Depreciation,
      DepreciationDto,
    );
    */
    console.log(createDepreciation);
    return await this.service.createDepreciation(createDepreciation);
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
