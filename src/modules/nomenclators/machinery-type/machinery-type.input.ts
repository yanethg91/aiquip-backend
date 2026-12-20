import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreateMachineryTypeInput {
  @Field(() => String, { nullable: true })
  name?: string;
}

@InputType()
export class UpdateMachineryTypeInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  name?: string;
}
