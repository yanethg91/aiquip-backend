import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreateNotificationInput {
  @Field(() => String, { nullable: true })
  title?: string;
  @Field(() => String, { nullable: true })
  message?: string;
  @Field(() => String, { nullable: true })
  type?: string;
  @Field(() => String, { nullable: true })
  userId?: string;
  @Field(() => Boolean, { nullable: true })
  read?: boolean;
}

@InputType()
export class UpdateNotificationInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  title?: string;
  @Field(() => String, { nullable: true })
  message?: string;
  @Field(() => String, { nullable: true })
  type?: string;
  @Field(() => String, { nullable: true })
  userId?: string;
  @Field(() => Boolean, { nullable: true })
  read?: boolean;
}
