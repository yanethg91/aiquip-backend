import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { BrandService } from './brand.service';
import { Brand } from './entities/brand.entity';
import { CreateBrandInput } from './dto/create-brand.input';
import { UpdateBrandInput } from './dto/update-brand.input';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { PaginateDTO } from '@ai-package/nest-common';
import { BrandDto } from './dto/brand.dto';
import { BrandPaginationDtoOut } from './dto/pagination-brand.dto';
import { UseGuards } from '@nestjs/common';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { Permissions } from '../../config/security/decorators/permissions.decorator';

@Resolver(() => Brand)
export class BrandResolver {
  constructor(
    private readonly service: BrandService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => BrandPaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @Permissions('brand_list')
  async getBrand(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<BrandPaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Mutation(() => BrandDto)
  @UseGuards(PermissionsGuard)
  @Permissions('brand_create')
  async createBrand(
    @Args('createBrand')
    brandInput: CreateBrandInput,
  ): Promise<BrandDto> {
    return this.mapper.map(
      await this.service.createBrand(brandInput),
      Brand,
      BrandDto,
    );
  }

  @Mutation(() => BrandDto)
  @UseGuards(PermissionsGuard)
  @Permissions('brand_update')
  async updateBrand(
    @Args('updateBrand')
    brandInput: UpdateBrandInput,
  ): Promise<BrandDto> {
    return this.mapper.map(
      await this.service.updateBrand(brandInput),
      Brand,
      BrandDto,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @Permissions('brand_delete')
  async removeBrand(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    return await this.service.remove(input);
  }
}
