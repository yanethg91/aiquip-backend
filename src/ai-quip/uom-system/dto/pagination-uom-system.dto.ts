import { Field, ObjectType } from '@nestjs/graphql';
import { UomSystemDto } from './uom-system.dto';

@ObjectType()
export class UomSystemPaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [UomSystemDto])
  items: UomSystemDto[];
}
