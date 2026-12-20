import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreateInvWeeklyParalysisInput {
  @Field(() => String, { nullable: true })
  entityCode?: string;
  @Field(() => String, { nullable: true })
  typeCode?: string;
  @Field(() => String, { nullable: true })
  year?: string;
  @Field(() => Number, { nullable: true })
  weekNumber?: number;
  @Field(() => Number, { nullable: true })
  totalInventory?: number;
  @Field(() => Number, { nullable: true })
  paralyzedInventory?: number;
  @Field(() => Number, { nullable: true })
  activePark?: number;
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}

@InputType()
export class UpdateInvWeeklyParalysisInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  entityCode?: string;
  @Field(() => String, { nullable: true })
  typeCode?: string;
  @Field(() => String, { nullable: true })
  year?: string;
  @Field(() => Number, { nullable: true })
  weekNumber?: number;
  @Field(() => Number, { nullable: true })
  totalInventory?: number;
  @Field(() => Number, { nullable: true })
  paralyzedInventory?: number;
  @Field(() => Number, { nullable: true })
  activePark?: number;
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}
