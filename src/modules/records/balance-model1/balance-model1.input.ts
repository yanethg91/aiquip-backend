import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreateBalanceModel1Input {
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}

@InputType()
export class UpdateBalanceModel1Input {
  @Field(() => ID)
  id: string;
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}
