import { ObjectType, Field } from '@nestjs/graphql';
import { BrandDto } from './brand.dto';

@ObjectType()
export class BrandPaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [BrandDto])
  items: BrandDto[];
}
