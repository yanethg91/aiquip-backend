import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreateInsuranceRateInput {
  @Field(() => String, { nullable: true })
  code?: string;
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => Number, { nullable: true })
  rate?: number;
  @Field(() => Date, { nullable: true })
  effectiveDate?: Date;
}

@InputType()
export class UpdateInsuranceRateInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  code?: string;
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => Number, { nullable: true })
  rate?: number;
  @Field(() => Date, { nullable: true })
  effectiveDate?: Date;
}
