import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreateBrandInput {
  @Field(() => String, { nullable: true })
  name?: string;
}

@InputType()
export class UpdateBrandInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  name?: string;
}
