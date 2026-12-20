import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreateIndicatorDashboardInput {
  @Field(() => String, { nullable: true })
  entityCode?: string;
  @Field(() => String, { nullable: true })
  year?: string;
  @Field(() => String, { nullable: true })
  indicatorName?: string;
  @Field(() => Number, { nullable: true })
  value?: number;
  @Field(() => Number, { nullable: true })
  target?: number;
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}

@InputType()
export class UpdateIndicatorDashboardInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  entityCode?: string;
  @Field(() => String, { nullable: true })
  year?: string;
  @Field(() => String, { nullable: true })
  indicatorName?: string;
  @Field(() => Number, { nullable: true })
  value?: number;
  @Field(() => Number, { nullable: true })
  target?: number;
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}
