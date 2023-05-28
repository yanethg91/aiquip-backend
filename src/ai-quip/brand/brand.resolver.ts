import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { BrandService } from './brand.service';
import { Brand } from './entities/brand.entity';
import { CreateBrandInput } from './dto/create-brand.input';
import { UpdateBrandInput } from './dto/update-brand.input';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { PaginateDTO } from 'src/config/pagination/dto/paginate.dto';
import { BrandDto } from './dto/brand.dto';
import { BrandPaginationDtoOut } from './dto/pagination-brand.dto';

@Resolver(() => Brand)
export class BrandResolver {
  constructor(
    private readonly service: BrandService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => BrandPaginationDtoOut)
  async getBrand(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<BrandPaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  //@Query(() => Brand, { name: 'brand' })
  //findOne(@Args('id', { type: () => Int }) id: number) {
  //  return this.brandService.findOne(id);
  //}

  @Mutation(() => BrandDto)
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
  async removeBrand(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    await this.service.remove(input);
    return true;
  }
}
