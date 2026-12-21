import { PaginateDTO } from '@ai-package/nest-common';
import { Args, Query, Resolver } from '@nestjs/graphql';
import { CountryService } from './country.service';
import { CountryPaginationDtoOut } from './dto/pagination-country.dto';
import { Country } from './entities/country.entity';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => Country)
export class CountryResolver {
  constructor(
    private readonly service: CountryService,
  ) {}

  @Query(() => CountryPaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('country_list')
  async getCountry(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<CountryPaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => Country)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('country_list')
  async findOne(
    @Args('id', { type: () => String })
    id: string,
  ): Promise<Country> {
    return await this.service.findOne(id);
  }

  @Query(() => String, { nullable: true })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('country_name')
  getCountryCodeByName(@Args('name') name: string): Promise<string> {
    return this.service.getCountryCodeByName(name);
  }
  //
  // @Query(() => Country)
  // async getCountryByName(
  //     @Args('name') name: getCountryByNameInput):  Promise<Country> {
  //   return this.service.getCountryByName(input.name);
  // }

  // @Mutation(() => CountryDto)
  // async createCountry(
  //   @Args('createCountry')
  //   countryInput: CreateCountryInput,
  // ): Promise<CountryDto> {
  //   return await this.service.createCountry(
  //     Country.fromEntity(countryInput),
  //   );
  // }

  // @Mutation(() => Country)
  // async updateCountry(
  //   @Args('updateCountry')
  //   countryInput: UpdateCountryInput,
  // ): Promise<CountryDto> {
  //   return await this.service.updateCountry(
  //     Country.fromEntity(countryInput),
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
