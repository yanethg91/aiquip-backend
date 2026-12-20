import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreateAuditLogInput {
  @Field(() => String, { nullable: true })
  entityCode?: string;
  @Field(() => String, { nullable: true })
  action?: string;
  @Field(() => String, { nullable: true })
  tableName?: string;
  @Field(() => String, { nullable: true })
  recordId?: string;
  @Field(() => GraphQLJSON, { nullable: true })
  oldValues?: any;
  @Field(() => GraphQLJSON, { nullable: true })
  newValues?: any;
  @Field(() => String, { nullable: true })
  userId?: string;
  @Field(() => Date, { nullable: true })
  createdAt?: Date;
}

@InputType()
export class UpdateAuditLogInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  entityCode?: string;
  @Field(() => String, { nullable: true })
  action?: string;
  @Field(() => String, { nullable: true })
  tableName?: string;
  @Field(() => String, { nullable: true })
  recordId?: string;
  @Field(() => GraphQLJSON, { nullable: true })
  oldValues?: any;
  @Field(() => GraphQLJSON, { nullable: true })
  newValues?: any;
  @Field(() => String, { nullable: true })
  userId?: string;
  @Field(() => Date, { nullable: true })
  createdAt?: Date;
}
