import { Field, ObjectType } from '@nestjs/graphql';
import { OilDto } from './oil.dto';

@ObjectType()
export class OilPaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [OilDto])
  items: OilDto[];
}
