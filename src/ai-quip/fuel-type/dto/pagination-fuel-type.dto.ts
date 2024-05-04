import { Field, ObjectType } from '@nestjs/graphql';
import { FuelTypeDto } from './fuel-type.dto';

@ObjectType()
export class FuelTypePaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [FuelTypeDto])
  items: FuelTypeDto[];
}
