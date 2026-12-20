import { Field, InputType, Int } from '@nestjs/graphql';
import {
  IsDateString,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

@InputType()
export class CycleServiceInput {
  @Field(() => Int)
  @IsNumber()
  @Min(1)
  order: number;

  @Field()
  @IsString()
  @MaxLength(20)
  serviceCode: string;

  @Field()
  @IsString()
  @MaxLength(100)
  serviceName: string;

  @Field(() => Int)
  @IsNumber()
  @Min(0)
  targetAccumulated: number;

  @Field(() => Int)
  @IsNumber()
  @Min(0)
  intervalFromPrevious: number;

  @Field()
  isLubrication: boolean;

  @Field()
  isMaintenance: boolean;

  @Field()
  isRG: boolean;

  @Field(() => [String], { nullable: true })
  @IsOptional()
  coincidentServices?: string[];
}

@InputType()
export class CreateMtp6Input {
  @Field()
  @IsString()
  @MaxLength(20)
  sigla: string;

  @Field()
  @IsDateString()
  date: string;

  @Field()
  @IsString()
  @MaxLength(10)
  year: string;

  @Field()
  @IsEnum(['1', '2'])
  semester: '1' | '2';

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0)
  dailyConsumption?: number;

  @Field()
  @IsEnum(['MTP11', 'AB9', 'C30', 'HOURS_REPORT'])
  consumptionSource: 'MTP11' | 'AB9' | 'C30' | 'HOURS_REPORT';

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0)
  accumulatedSinceLastMTL?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0)
  monthlyTotal?: number;

  @Field(() => [CycleServiceInput], { nullable: true })
  @IsOptional()
  cycleServices?: CycleServiceInput[];

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  executedServiceCode?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsDateString()
  executionDate?: string;

  @Field({ nullable: true })
  @IsOptional()
  accumulatedReset?: boolean;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0)
  accumulatedForRG?: number;

  @Field()
  @IsString()
  @MaxLength(10)
  rgSemester: string;
}
