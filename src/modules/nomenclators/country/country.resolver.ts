import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Country } from './country.entity';
import { CountryService } from './country.service';
import { CreateCountryInput, UpdateCountryInput } from './country.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('CountryPage')
export class CountryPage {
  @Field(() => Int)
  count: number;

  @Field(() => [Country], { nullable: 'items' })
  items: Country[];
}

@Resolver(() => Country)
export class CountryResolver {
  constructor(private readonly service: CountryService) {}


  @Query(() => CountryPage, { name: 'getCountry' })
  async getCountry(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

    @Query(() => String, { name: 'getCountryCodeByName', nullable: true })
  async getCountryCodeByName(@Args('name') name: string): Promise<string | null> {
    const country = await this.service['repo'].findOne({ where: { name } });
    return country?.code ?? null;
  }

@Mutation(() => Country, { name: 'createCountry' })
  async createCountry(@Args('createCountry') input: CreateCountryInput) {
    return this.service.create(input);
  }

  @Mutation(() => Country, { name: 'updateCountry' })
  async updateCountry(@Args('updateCountry') input: UpdateCountryInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteCountry' })
  async deleteCountry(@Args('id', { type: () => [ID], nullable: true }) id: string[]) {
    return this.service.remove(id ?? []);
  }
}
