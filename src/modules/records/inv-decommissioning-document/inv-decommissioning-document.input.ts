import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreateInvDecommissioningDocumentInput {
  @Field(() => String, { nullable: true })
  entityCode?: string;
  @Field(() => String, { nullable: true })
  sigla?: string;
  @Field(() => String, { nullable: true })
  documentType?: string;
  @Field(() => Date, { nullable: true })
  documentDate?: Date;
  @Field(() => String, { nullable: true })
  content?: string;
  @Field(() => String, { nullable: true })
  filePath?: string;
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}

@InputType()
export class UpdateInvDecommissioningDocumentInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  entityCode?: string;
  @Field(() => String, { nullable: true })
  sigla?: string;
  @Field(() => String, { nullable: true })
  documentType?: string;
  @Field(() => Date, { nullable: true })
  documentDate?: Date;
  @Field(() => String, { nullable: true })
  content?: string;
  @Field(() => String, { nullable: true })
  filePath?: string;
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}
