import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { ProvinceService } from './province.service';
import { Province } from './entities/province.entity';
import { PaginateDTO } from '@ai-package/nest-common';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { ProvincePaginationDtoOut } from './dto/pagination-province.dto';

@Resolver(() => Province)
export class ProvinceResolver {
  constructor(
    private readonly service: ProvinceService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => ProvincePaginationDtoOut)
  async getProvince(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<ProvincePaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => Province)
  async findOne(
    @Args('id', { type: () => String })
    id: string,
  ): Promise<Province> {
    return await this.service.findOne(id);
  }

  // @Mutation(() => ProvinceDto)
  // async createProvince(
  //   @Args('createProvince')
  //   provinceInput: CreateProvinceInput,
  // ): Promise<ProvinceDto> {
  //   return this.mapper.map(
  //     await this.service.createProvince(provinceInput),
  //     Province,
  //     ProvinceDto,
  //   );
  // }

  // @Mutation(() => ProvinceDto)
  // async updateProvince(
  //   @Args('updateProvince')
  //   provinceInput: UpdateProvinceInput,
  // ): Promise<ProvinceDto> {
  //   return this.mapper.map(
  //     await this.service.updateProvince(provinceInput),
  //     Province,
  //     ProvinceDto,
  //   );
  // }

  @Mutation(() => Boolean)
  async removeProvince(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    return await this.service.remove(input);
  }
}
