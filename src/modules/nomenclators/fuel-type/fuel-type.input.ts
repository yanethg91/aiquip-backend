import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreateFuelTypeInput {
  @Field(() => String, { nullable: true })
  name?: string;
}

@InputType()
export class UpdateFuelTypeInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  name?: string;
}
