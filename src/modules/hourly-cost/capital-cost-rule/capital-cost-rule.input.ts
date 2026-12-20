import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreateCapitalCostRuleInput {
  @Field(() => String, { nullable: true })
  code?: string;
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => Number, { nullable: true })
  annualInterestRate?: number;
  @Field(() => Date, { nullable: true })
  effectiveDate?: Date;
  @Field(() => Boolean, { nullable: true })
  isActive?: boolean;
}

@InputType()
export class UpdateCapitalCostRuleInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  code?: string;
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => Number, { nullable: true })
  annualInterestRate?: number;
  @Field(() => Date, { nullable: true })
  effectiveDate?: Date;
  @Field(() => Boolean, { nullable: true })
  isActive?: boolean;
}
