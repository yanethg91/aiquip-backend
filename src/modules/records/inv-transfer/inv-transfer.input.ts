import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreateInvTransferInput {
  @Field(() => String, { nullable: true })
  entityCode?: string;
  @Field(() => String, { nullable: true })
  sigla?: string;
  @Field(() => String, { nullable: true })
  transferType?: string;
  @Field(() => String, { nullable: true })
  fromUeb?: string;
  @Field(() => String, { nullable: true })
  toUeb?: string;
  @Field(() => String, { nullable: true })
  fromCompany?: string;
  @Field(() => String, { nullable: true })
  toCompany?: string;
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}

@InputType()
export class UpdateInvTransferInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  entityCode?: string;
  @Field(() => String, { nullable: true })
  sigla?: string;
  @Field(() => String, { nullable: true })
  transferType?: string;
  @Field(() => String, { nullable: true })
  fromUeb?: string;
  @Field(() => String, { nullable: true })
  toUeb?: string;
  @Field(() => String, { nullable: true })
  fromCompany?: string;
  @Field(() => String, { nullable: true })
  toCompany?: string;
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}
