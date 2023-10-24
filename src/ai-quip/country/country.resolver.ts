import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { CountryService } from './country.service';
import { Country } from './entities/country.entity';
import { PaginateDTO } from '@ai-package/nest-common';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { CountryPaginationDtoOut } from './dto/pagination-country.dto';

@Resolver(() => Country)
export class CountryResolver {
  constructor(
    private readonly service: CountryService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => CountryPaginationDtoOut)
  async getCountry(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<CountryPaginationDtoOut> {
    console.log('AQUIIIII');
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => Country)
  async findOne(
    @Args('id', { type: () => String })
    id: string,
  ): Promise<Country> {
    return await this.service.findOne(id);
  }

  // @Mutation(() => CountryDto)
  // async createCountry(
  //   @Args('createCountry')
  //   countryInput: CreateCountryInput,
  // ): Promise<CountryDto> {
  //   return await this.service.createCountry(
  //     this.mapper.map(countryInput, CreateCountryInput, Country),
  //   );
  // }

  // @Mutation(() => Country)
  // async updateCountry(
  //   @Args('updateCountry')
  //   countryInput: UpdateCountryInput,
  // ): Promise<CountryDto> {
  //   return await this.service.updateCountry(
  //     this.mapper.map(countryInput, UpdateCountryInput, Country),
  //   );
  // }

  // @Mutation(() => Boolean)
  // async removeCountry(
  //   @Args('ids', { type: () => [String] })
  //   input: string[],
  // ): Promise<boolean> {
  //   return await this.service.remove(input);
  // }
}
