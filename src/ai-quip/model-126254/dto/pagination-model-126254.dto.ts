import { Field, ObjectType } from '@nestjs/graphql';
import { Model126254Dto } from './model-126254.dto';

@ObjectType()
export class Model126254PaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [Model126254Dto])
  items: Model126254Dto[];
}
