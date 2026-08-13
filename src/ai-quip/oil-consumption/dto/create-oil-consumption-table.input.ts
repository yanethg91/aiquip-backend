import { Field, Float, InputType } from '@nestjs/graphql';
import { ConsumptionOilType } from '../entities/oil-consumption-table.entity';

@InputType()
export class CreateOilConsumptionTableInput {
  @Field()
  name: string;

  @Field(() => ConsumptionOilType)
  consumptionType: ConsumptionOilType;

  @Field({ nullable: true })
  description?: string;

  @Field(() => Float, { nullable: true })
  initialPower?: number;

  @Field(() => Float, { nullable: true })
  powerRange?: number;
}
