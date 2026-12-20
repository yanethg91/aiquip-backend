import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Fuel } from './fuel.entity';

@InputType()
export class CreateFuelInput {
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => String, { nullable: true })
  description?: string;
  @Field(() => String, { nullable: true })
  octaneRating?: string;
  @Field(() => String, { nullable: true, description: 'id de FuelType' })
  fuelTypeId?: string;
}

@InputType()
export class UpdateFuelInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => String, { nullable: true })
  description?: string;
  @Field(() => String, { nullable: true })
  octaneRating?: string;
  @Field(() => String, { nullable: true, description: 'id de FuelType' })
  fuelTypeId?: string;
}
