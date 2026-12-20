import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreateLegalPersonRegistryInput {
  @Field(() => String, { nullable: true })
  registryType?: string;
  @Field(() => String, { nullable: true })
  nitCode?: string;
  @Field(() => String, { nullable: true })
  reeupCode?: string;
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => String, { nullable: true })
  observation?: string;
}

@InputType()
export class UpdateLegalPersonRegistryInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  registryType?: string;
  @Field(() => String, { nullable: true })
  nitCode?: string;
  @Field(() => String, { nullable: true })
  reeupCode?: string;
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => String, { nullable: true })
  observation?: string;
}
