import { Args, Query, Resolver } from '@nestjs/graphql';
import { ProvinceService } from './province.service';
import { Province } from './entities/province.entity';
import { PaginateDTO } from '@ai-package/nest-common';
import { ProvincePaginationDtoOut } from './dto/pagination-province.dto';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => Province)
export class ProvinceResolver {
  constructor(private readonly service: ProvinceService) {}

  @Query(() => ProvincePaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('province_list')
  async getProvince(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<ProvincePaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => Province)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('province_one')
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

  // @Mutation(() => Boolean)
  // async removeProvince(
  //   @Args('ids', { type: () => [String] })
  //   input: string[],
  // ): Promise<boolean> {
  //   return await this.service.remove(input);
  // }
}
