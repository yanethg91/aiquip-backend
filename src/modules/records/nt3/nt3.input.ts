import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreateNt3Input {
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}

@InputType()
export class UpdateNt3Input {
  @Field(() => ID)
  id: number;
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}
