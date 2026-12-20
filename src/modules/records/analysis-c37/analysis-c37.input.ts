import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreateAnalysisC37Input {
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
export class UpdateAnalysisC37Input {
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
