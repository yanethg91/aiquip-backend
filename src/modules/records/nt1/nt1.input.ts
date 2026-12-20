import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreateNt1Input {
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}

@InputType()
export class UpdateNt1Input {
  @Field(() => ID)
  id: number;
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}
