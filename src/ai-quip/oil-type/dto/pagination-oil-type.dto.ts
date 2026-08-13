import { Field, ObjectType } from '@nestjs/graphql';
import { OilTypeDto } from './oil-type.dto';

@ObjectType()
export class OilTypePaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [OilTypeDto])
  items: OilTypeDto[];
}
