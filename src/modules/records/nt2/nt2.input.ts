import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreateNt2Input {
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}

@InputType()
export class UpdateNt2Input {
  @Field(() => ID)
  id: number;
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}
