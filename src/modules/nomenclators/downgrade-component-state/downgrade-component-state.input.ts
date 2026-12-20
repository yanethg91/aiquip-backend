import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreateDowngradeComponentStateInput {
  @Field(() => String, { nullable: true })
  name?: string;
}

@InputType()
export class UpdateDowngradeComponentStateInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  name?: string;
}
