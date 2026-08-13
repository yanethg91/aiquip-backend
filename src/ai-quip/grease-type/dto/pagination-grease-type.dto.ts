import { Field, ObjectType } from '@nestjs/graphql';
import { GreaseTypeDto } from './grease-type.dto';

@ObjectType()
export class GreaseTypePaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [GreaseTypeDto])
  items: GreaseTypeDto[];
}
