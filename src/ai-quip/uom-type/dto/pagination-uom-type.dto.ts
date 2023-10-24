import { Field, ObjectType } from '@nestjs/graphql';
import { UomType } from '../entities/uom-type.entity';

@ObjectType()
export class UomTypePaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [UomType])
  items: UomType[];
}
