import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { SalaryScale, GradeEnum } from './salary-scale.entity';

@InputType()
export class CreateSalaryScaleInput {
  @Field(() => String, { nullable: true })
  code?: string;
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => String, { nullable: true })
  grade?: string;
  @Field(() => Number, { nullable: true })
  hourlyRate?: number;
  @Field(() => Boolean, { nullable: true })
  includesCharges?: boolean;
  @Field(() => Date, { nullable: true })
  effectiveDate?: Date;
  @Field(() => GradeEnum, { nullable: true })
  grade?: GradeEnum;
}

@InputType()
export class UpdateSalaryScaleInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  code?: string;
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => String, { nullable: true })
  grade?: string;
  @Field(() => Number, { nullable: true })
  hourlyRate?: number;
  @Field(() => Boolean, { nullable: true })
  includesCharges?: boolean;
  @Field(() => Date, { nullable: true })
  effectiveDate?: Date;
  @Field(() => GradeEnum, { nullable: true })
  grade?: GradeEnum;
}
