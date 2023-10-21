import { Field, ObjectType } from '@nestjs/graphql';
import { UomDto } from './uom.dto';

@ObjectType()
export class UomPaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [UomDto])
  items: UomDto[];
}
