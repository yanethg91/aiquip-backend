import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreatePriceParameterInput {
  @Field(() => String, { nullable: true })
  code?: string;
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => Number, { nullable: true })
  value?: number;
  @Field(() => String, { nullable: true })
  unit?: string;
  @Field(() => Date, { nullable: true })
  effectiveDate?: Date;
  @Field(() => String, { nullable: true })
  source?: string;
}

@InputType()
export class UpdatePriceParameterInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  code?: string;
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => Number, { nullable: true })
  value?: number;
  @Field(() => String, { nullable: true })
  unit?: string;
  @Field(() => Date, { nullable: true })
  effectiveDate?: Date;
  @Field(() => String, { nullable: true })
  source?: string;
}
