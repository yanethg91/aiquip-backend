import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Grease } from './grease.entity';

@InputType()
export class CreateGreaseInput {
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => String, { nullable: true })
  description?: string;
  @Field(() => String, { nullable: true })
  manufacturer?: string;
  @Field(() => String, { nullable: true })
  partNumber?: string;
  @Field(() => String, { nullable: true, description: 'id de GreaseType' })
  greaseTypeId?: string;
}

@InputType()
export class UpdateGreaseInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => String, { nullable: true })
  description?: string;
  @Field(() => String, { nullable: true })
  manufacturer?: string;
  @Field(() => String, { nullable: true })
  partNumber?: string;
  @Field(() => String, { nullable: true, description: 'id de GreaseType' })
  greaseTypeId?: string;
}
