import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreateInvDecommissioningTransferRequestInput {
  @Field(() => String, { nullable: true })
  entityCode?: string;
  @Field(() => String, { nullable: true })
  sigla?: string;
  @Field(() => String, { nullable: true })
  transferVariant?: string;
  @Field(() => String, { nullable: true })
  status?: string;
  @Field(() => Date, { nullable: true })
  requestDate?: Date;
  @Field(() => Date, { nullable: true })
  approvalDate?: Date;
  @Field(() => String, { nullable: true })
  reason?: string;
  @Field(() => String, { nullable: true })
  approverName?: string;
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}

@InputType()
export class UpdateInvDecommissioningTransferRequestInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  entityCode?: string;
  @Field(() => String, { nullable: true })
  sigla?: string;
  @Field(() => String, { nullable: true })
  transferVariant?: string;
  @Field(() => String, { nullable: true })
  status?: string;
  @Field(() => Date, { nullable: true })
  requestDate?: Date;
  @Field(() => Date, { nullable: true })
  approvalDate?: Date;
  @Field(() => String, { nullable: true })
  reason?: string;
  @Field(() => String, { nullable: true })
  approverName?: string;
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}
