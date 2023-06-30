import { Field, ObjectType } from '@nestjs/graphql';
import { MachineryTypeDto } from './Machinery-type.dto';

@ObjectType()
export class MachineryTypePaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [MachineryTypeDto])
  items: MachineryTypeDto[];
}
