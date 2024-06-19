import { PaginateDTO } from '@ai-package/nest-common';
import { UserIp } from '@ai-package/trace-nats';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { Args, Query, Resolver } from '@nestjs/graphql';
import { CountryService } from './country.service';
import { CountryPaginationDtoOut } from './dto/pagination-country.dto';
import { Country } from './entities/country.entity';
export { UserIp } from '@ai-package/trace-nats';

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
    @UserIp() ip: string,
  ): Promise<CountryPaginationDtoOut> {
    console.log({ ip });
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
