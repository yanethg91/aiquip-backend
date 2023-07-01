import { Field, ObjectType } from '@nestjs/graphql';
import { MachineryTypeDto } from './machinery-type.dto';

@ObjectType()
export class MachineryTypePaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [MachineryTypeDto])
  items: MachineryTypeDto[];
}
