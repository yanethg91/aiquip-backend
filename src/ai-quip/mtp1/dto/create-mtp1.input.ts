import { Field, InputType, Int } from '@nestjs/graphql';
import {
  IsDateString,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Max,
  Min,
} from 'class-validator';

@InputType()
export class YearConsumptionInput {
  @Field()
  @IsString()
  @MaxLength(10)
  year: string;

  @Field(() => [MonthlyConsumptionInput])
  monthly: MonthlyConsumptionInput[];
}

@InputType()
export class MonthlyConsumptionInput {
  @Field(() => Int)
  @IsNumber()
  @Min(1)
  @Max(12)
  month: number;

  @Field(() => Int)
  @IsNumber()
  @Min(0)
  consumption: number;
}

@InputType()
export class MonthlyPlanInput {
  @Field(() => Int)
  @IsNumber()
  @Min(1)
  @Max(12)
  month: number;

  @Field(() => Int)
  @IsNumber()
  @Min(0)
  estimatedConsumption: number;

  @Field(() => Int)
  @IsNumber()
  @Min(0)
  utilizationIndex: number;

  @Field(() => Int)
  @IsNumber()
  @Min(0)
  consumptionIndex: number;
}

@InputType()
export class PlannedServiceInput {
  @Field()
  @IsString()
  @MaxLength(20)
  serviceCode: string;

  @Field(() => Int)
  @IsNumber()
  @Min(1)
  @Max(12)
  month: number;

  @Field(() => Int)
  @IsNumber()
  @Min(0)
  count: number;
}

@InputType()
export class PendingRGInput {
  @Field()
  @IsDateString()
  originalDueDate: string;

  @Field(() => Int)
  @IsNumber()
  @Min(1)
  @Max(12)
  plannedMonth: number;

  @Field()
  @IsString()
  @MaxLength(200)
  reason: string;
}

@InputType()
export class CreateMtp1Input {
  @Field()
  @IsString()
  @MaxLength(20)
  sigla: string;

  @Field()
  @IsString()
  @MaxLength(10)
  planYear: string;

  @Field(() => [YearConsumptionInput], { nullable: true })
  @IsOptional()
  previousTwoYears?: YearConsumptionInput[];

  @Field(() => [MonthlyConsumptionInput], { nullable: true })
  @IsOptional()
  firstSemesterCurrent?: MonthlyConsumptionInput[];

  @Field(() => [MonthlyPlanInput], { nullable: true })
  @IsOptional()
  estimatedCurrentYear?: MonthlyPlanInput[];

  @Field(() => [MonthlyPlanInput], { nullable: true })
  @IsOptional()
  estimatedPlanYear?: MonthlyPlanInput[];

  @Field(() => [PlannedServiceInput], { nullable: true })
  @IsOptional()
  plannedServices?: PlannedServiceInput[];

  @Field(() => [PendingRGInput], { nullable: true })
  @IsOptional()
  pendingRGs?: PendingRGInput[];

  @Field({ nullable: true })
  @IsOptional()
  @IsEnum(['DRAFT', 'APPROVED', 'EXECUTED'])
  status?: 'DRAFT' | 'APPROVED' | 'EXECUTED';
}
