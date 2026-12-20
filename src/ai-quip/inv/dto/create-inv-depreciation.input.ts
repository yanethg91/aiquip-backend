import { Field, InputType, Float } from '@nestjs/graphql';
import {
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

@InputType()
export class CreateInvDepreciationInput {
  @Field()
  @IsString()
  @MaxLength(20)
  entityCode: string;

  @Field()
  @IsString()
  @MaxLength(50)
  sigla: string;

  @Field()
  @IsString()
  @MaxLength(10)
  year: string;

  @Field(() => Float)
  @IsNumber()
  @Min(0)
  initialValue: number;

  @Field(() => Float)
  @IsNumber()
  @Min(0)
  appraisalValue: number;

  @Field(() => Float)
  @IsNumber()
  @Min(0)
  majorRepairCost: number;

  @Field(() => Float)
  @IsNumber()
  @Min(0)
  accumulatedDepreciation: number;

  @Field(() => Float)
  @IsNumber()
  @Min(0)
  annualRate: number;

  @Field(() => Float)
  @IsNumber()
  @Min(0)
  bookValue: number;

  @Field(() => Float)
  @IsNumber()
  @Min(0)
  residualValue: number;

  @Field({ defaultValue: false })
  @IsOptional()
  isCalculated: boolean;
}
