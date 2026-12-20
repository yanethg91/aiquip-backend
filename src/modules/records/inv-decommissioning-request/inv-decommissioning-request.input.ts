import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreateInvDecommissioningRequestInput {
  @Field(() => String, { nullable: true })
  entityCode?: string;
  @Field(() => String, { nullable: true })
  sigla?: string;
  @Field(() => String, { nullable: true })
  cause?: string;
  @Field(() => String, { nullable: true })
  status?: string;
  @Field(() => Date, { nullable: true })
  requestDate?: Date;
  @Field(() => Date, { nullable: true })
  approvalDate?: Date;
  @Field(() => String, { nullable: true })
  components?: string;
  @Field(() => String, { nullable: true })
  attachments?: string;
  @Field(() => String, { nullable: true })
  approverName?: string;
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}

@InputType()
export class UpdateInvDecommissioningRequestInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  entityCode?: string;
  @Field(() => String, { nullable: true })
  sigla?: string;
  @Field(() => String, { nullable: true })
  cause?: string;
  @Field(() => String, { nullable: true })
  status?: string;
  @Field(() => Date, { nullable: true })
  requestDate?: Date;
  @Field(() => Date, { nullable: true })
  approvalDate?: Date;
  @Field(() => String, { nullable: true })
  components?: string;
  @Field(() => String, { nullable: true })
  attachments?: string;
  @Field(() => String, { nullable: true })
  approverName?: string;
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}
