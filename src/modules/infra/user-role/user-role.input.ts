import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreateUserRoleInput {
  @Field(() => String, { nullable: true })
  userName?: string;
  @Field(() => String, { nullable: true })
  role?: string;
  @Field(() => String, { nullable: true })
  entityCode?: string;
  @Field(() => Boolean, { nullable: true })
  isActive?: boolean;
}

@InputType()
export class UpdateUserRoleInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  userName?: string;
  @Field(() => String, { nullable: true })
  role?: string;
  @Field(() => String, { nullable: true })
  entityCode?: string;
  @Field(() => Boolean, { nullable: true })
  isActive?: boolean;
}
