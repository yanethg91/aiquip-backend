import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreateReportConfigInput {
  @Field(() => String, { nullable: true })
  entityCode?: string;
  @Field(() => String, { nullable: true })
  reportName?: string;
  @Field(() => String, { nullable: true })
  reportType?: string;
  @Field(() => Boolean, { nullable: true })
  isActive?: boolean;
}

@InputType()
export class UpdateReportConfigInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  entityCode?: string;
  @Field(() => String, { nullable: true })
  reportName?: string;
  @Field(() => String, { nullable: true })
  reportType?: string;
  @Field(() => Boolean, { nullable: true })
  isActive?: boolean;
}
