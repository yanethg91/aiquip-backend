import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { StatusEnum } from './mtp1.entity';

@InputType()
export class CreateMtp1Input {
  @Field(() => String, { nullable: true })
  sigla?: string;
  @Field(() => String, { nullable: true })
  planYear?: string;
  @Field(() => Date, { nullable: true })
  approvedDate?: Date;
  @Field(() => String, { nullable: true })
  approvedBy?: string;
  @Field(() => StatusEnum, { nullable: true })
  status?: StatusEnum;
  @Field(() => GraphQLJSON, { nullable: true })
  previousTwoYears?: any;
  @Field(() => GraphQLJSON, { nullable: true })
  firstSemesterCurrent?: any;
  @Field(() => GraphQLJSON, { nullable: true })
  estimatedCurrentYear?: any;
  @Field(() => GraphQLJSON, { nullable: true })
  estimatedPlanYear?: any;
  @Field(() => GraphQLJSON, { nullable: true })
  plannedServices?: any;
  @Field(() => GraphQLJSON, { nullable: true })
  pendingRGs?: any;
}

@InputType()
export class UpdateMtp1Input {
  @Field(() => ID)
  id: number;
  @Field(() => String, { nullable: true })
  sigla?: string;
  @Field(() => String, { nullable: true })
  planYear?: string;
  @Field(() => Date, { nullable: true })
  approvedDate?: Date;
  @Field(() => String, { nullable: true })
  approvedBy?: string;
  @Field(() => StatusEnum, { nullable: true })
  status?: StatusEnum;
  @Field(() => GraphQLJSON, { nullable: true })
  previousTwoYears?: any;
  @Field(() => GraphQLJSON, { nullable: true })
  firstSemesterCurrent?: any;
  @Field(() => GraphQLJSON, { nullable: true })
  estimatedCurrentYear?: any;
  @Field(() => GraphQLJSON, { nullable: true })
  estimatedPlanYear?: any;
  @Field(() => GraphQLJSON, { nullable: true })
  plannedServices?: any;
  @Field(() => GraphQLJSON, { nullable: true })
  pendingRGs?: any;
}
