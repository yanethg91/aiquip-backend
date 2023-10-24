import { Field, ObjectType } from '@nestjs/graphql';
import { Province } from '../entities/province.entity';

@ObjectType()
export class ProvincePaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [Province])
  items: Province[];
}
