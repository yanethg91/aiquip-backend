import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreateCountryInput {
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => String, { nullable: true })
  code?: string;
  @Field(() => String, { nullable: true })
  codeM49?: string;
  @Field(() => String, { nullable: true })
  codeIsoAlpha3?: string;
}

@InputType()
export class UpdateCountryInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => String, { nullable: true })
  code?: string;
  @Field(() => String, { nullable: true })
  codeM49?: string;
  @Field(() => String, { nullable: true })
  codeIsoAlpha3?: string;
}
