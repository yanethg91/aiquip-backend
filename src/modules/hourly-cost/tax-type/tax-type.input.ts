import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreateTaxTypeInput {
  @Field(() => String, { nullable: true })
  code?: string;
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => Number, { nullable: true })
  annualAmount?: number;
  @Field(() => String, { nullable: true })
  description?: string;
}

@InputType()
export class UpdateTaxTypeInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  code?: string;
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => Number, { nullable: true })
  annualAmount?: number;
  @Field(() => String, { nullable: true })
  description?: string;
}
