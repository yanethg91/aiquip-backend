import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreateBalanceValidationInput {
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}

@InputType()
export class UpdateBalanceValidationInput {
  @Field(() => ID)
  id: string;
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}
