import { Field, ObjectType } from '@nestjs/graphql';
import { CountryDto } from './country.dto';

@ObjectType()
export class CountryPaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [CountryDto])
  items: CountryDto[];
}
