import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { GreaseConsumption } from './grease-consumption.entity';

@InputType()
export class CreateGreaseConsumptionInput {
  @Field(() => Number, { nullable: true })
  consumptionUnder100?: number;
  @Field(() => Number, { nullable: true })
  consumption100to150?: number;
  @Field(() => Number, { nullable: true })
  consumption150to200?: number;
  @Field(() => Number, { nullable: true })
  consumptionOver200?: number;
  @Field(() => String, { nullable: true, description: 'id de EquipmentType' })
  equipmentTypeId?: string;
}

@InputType()
export class UpdateGreaseConsumptionInput {
  @Field(() => ID)
  id: string;
  @Field(() => Number, { nullable: true })
  consumptionUnder100?: number;
  @Field(() => Number, { nullable: true })
  consumption100to150?: number;
  @Field(() => Number, { nullable: true })
  consumption150to200?: number;
  @Field(() => Number, { nullable: true })
  consumptionOver200?: number;
  @Field(() => String, { nullable: true, description: 'id de EquipmentType' })
  equipmentTypeId?: string;
}
