import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreateInvOperatorAssignmentInput {
  @Field(() => String, { nullable: true })
  entityCode?: string;
  @Field(() => String, { nullable: true })
  operatorName?: string;
  @Field(() => Date, { nullable: true })
  fromDate?: Date;
  @Field(() => Date, { nullable: true })
  toDate?: Date;
  @Field(() => String, { nullable: true })
  laborFile?: string;
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}

@InputType()
export class UpdateInvOperatorAssignmentInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  entityCode?: string;
  @Field(() => String, { nullable: true })
  operatorName?: string;
  @Field(() => Date, { nullable: true })
  fromDate?: Date;
  @Field(() => Date, { nullable: true })
  toDate?: Date;
  @Field(() => String, { nullable: true })
  laborFile?: string;
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}
