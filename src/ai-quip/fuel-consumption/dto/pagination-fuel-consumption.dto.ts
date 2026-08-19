import { Field, ObjectType } from '@nestjs/graphql';
import { FuelConsumptionDto } from './fuel-consumption.dto';

@ObjectType()
export class FuelConsumptionPaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [FuelConsumptionDto])
  items: FuelConsumptionDto[];
}
