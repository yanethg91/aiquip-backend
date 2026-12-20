import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreateAnalysisC38OneInput {
  @Field(() => String, { nullable: true })
  year?: string;
  @Field(() => String, { nullable: true })
  month?: string;
  @Field(() => String, { nullable: true })
  brigade?: string;
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}

@InputType()
export class UpdateAnalysisC38OneInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  year?: string;
  @Field(() => String, { nullable: true })
  month?: string;
  @Field(() => String, { nullable: true })
  brigade?: string;
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}
