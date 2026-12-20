import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { FuelConsumption } from './fuel-consumption.entity';

@InputType()
export class CreateFuelConsumptionInput {
  @Field(() => String, { nullable: true })
  description?: string;
  @Field(() => Number, { nullable: true })
  consumptionValue?: number;
  @Field(() => String, { nullable: true })
  entityCode?: string;
  @Field(() => String, { nullable: true })
  year?: string;
  @Field(() => String, { nullable: true })
  month?: string;
  @Field(() => String, { nullable: true })
  brigade?: string;
  @Field(() => String, { nullable: true, description: 'id de EquipmentType' })
  equipmentTypeId?: string;
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}

@InputType()
export class UpdateFuelConsumptionInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  description?: string;
  @Field(() => Number, { nullable: true })
  consumptionValue?: number;
  @Field(() => String, { nullable: true })
  entityCode?: string;
  @Field(() => String, { nullable: true })
  year?: string;
  @Field(() => String, { nullable: true })
  month?: string;
  @Field(() => String, { nullable: true })
  brigade?: string;
  @Field(() => String, { nullable: true, description: 'id de EquipmentType' })
  equipmentTypeId?: string;
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}
