import { Field, ObjectType } from '@nestjs/graphql';
import { GreaseConsumptionDto } from './grease-consumption.dto';

@ObjectType()
export class GreaseConsumptionPaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [GreaseConsumptionDto])
  items: GreaseConsumptionDto[];
}
