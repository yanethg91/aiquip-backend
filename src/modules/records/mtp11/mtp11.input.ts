import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreateMtp11Input {
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}

@InputType()
export class UpdateMtp11Input {
  @Field(() => ID)
  id: number;
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}
