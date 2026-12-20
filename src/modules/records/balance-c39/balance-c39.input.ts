import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreateBalanceC39Input {
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}

@InputType()
export class UpdateBalanceC39Input {
  @Field(() => ID)
  id: string;
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}
