import { Field, ObjectType } from '@nestjs/graphql';
import { GreaseDto } from './grease.dto';

@ObjectType()
export class GreasePaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [GreaseDto])
  items: GreaseDto[];
}
