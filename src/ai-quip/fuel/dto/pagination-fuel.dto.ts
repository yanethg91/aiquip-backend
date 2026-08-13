import { Field, ObjectType } from '@nestjs/graphql';
import { FuelDto } from './fuel.dto';

@ObjectType()
export class FuelPaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [FuelDto])
  items: FuelDto[];
}
