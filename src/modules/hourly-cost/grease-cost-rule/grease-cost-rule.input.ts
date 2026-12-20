import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreateGreaseCostRuleInput {
  @Field(() => String, { nullable: true })
  code?: string;
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => Number, { nullable: true })
  pricePerUnit?: number;
  @Field(() => String, { nullable: true })
  currency?: string;
  @Field(() => Number, { nullable: true })
  consumptionPerHour?: number;
  @Field(() => Date, { nullable: true })
  effectiveDate?: Date;
  @Field(() => Boolean, { nullable: true })
  isActive?: boolean;
}

@InputType()
export class UpdateGreaseCostRuleInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  code?: string;
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => Number, { nullable: true })
  pricePerUnit?: number;
  @Field(() => String, { nullable: true })
  currency?: string;
  @Field(() => Number, { nullable: true })
  consumptionPerHour?: number;
  @Field(() => Date, { nullable: true })
  effectiveDate?: Date;
  @Field(() => Boolean, { nullable: true })
  isActive?: boolean;
}
