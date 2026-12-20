import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { RepairCoeff, CategoryEnum } from './repair-coeff.entity';

@InputType()
export class CreateRepairCoeffInput {
  @Field(() => String, { nullable: true })
  code?: string;
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => Number, { nullable: true })
  value?: number;
  @Field(() => String, { nullable: true })
  category?: string;
}

@InputType()
export class UpdateRepairCoeffInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  code?: string;
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => Number, { nullable: true })
  value?: number;
  @Field(() => String, { nullable: true })
  category?: string;
}
