import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreateInvDepreciationInput {
  @Field(() => String, { nullable: true })
  entityCode?: string;
  @Field(() => String, { nullable: true })
  sigla?: string;
  @Field(() => String, { nullable: true })
  year?: string;
  @Field(() => Number, { nullable: true })
  initialValue?: number;
  @Field(() => Number, { nullable: true })
  appraisalValue?: number;
  @Field(() => Number, { nullable: true })
  majorRepairCost?: number;
  @Field(() => Number, { nullable: true })
  accumulatedDepreciation?: number;
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}

@InputType()
export class UpdateInvDepreciationInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  entityCode?: string;
  @Field(() => String, { nullable: true })
  sigla?: string;
  @Field(() => String, { nullable: true })
  year?: string;
  @Field(() => Number, { nullable: true })
  initialValue?: number;
  @Field(() => Number, { nullable: true })
  appraisalValue?: number;
  @Field(() => Number, { nullable: true })
  majorRepairCost?: number;
  @Field(() => Number, { nullable: true })
  accumulatedDepreciation?: number;
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}
