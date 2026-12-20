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
export class LaborRecordInput {
  @Field(() => Int)
  @IsNumber()
  workerId: number;

  @Field()
  @IsString()
  @MaxLength(100)
  workerName: string;

  @Field()
  @IsString()
  @MaxLength(200)
  task: string;

  @Field(() => Int)
  @IsNumber()
  @Min(0)
  normHours: number;

  @Field(() => Int)
  @IsNumber()
  @Min(0)
  actualHours: number;

  @Field(() => Int)
  @IsNumber()
  @Min(0)
  hourlyRate: number;

  @Field(() => Int)
  @IsNumber()
  @Min(0)
  cost: number;
}

@InputType()
export class MaterialRecordInput {
  @Field()
  @IsString()
  @MaxLength(50)
  code: string;

  @Field()
  @IsString()
  @MaxLength(200)
  description: string;

  @Field(() => Int)
  @IsNumber()
  @Min(1)
  quantity: number;

  @Field(() => Int)
  @IsNumber()
  @Min(0)
  officialPrice: number;

  @Field(() => Int)
  @IsNumber()
  @Min(0)
  total: number;
}

@InputType()
export class InterruptionRecordInput {
  @Field()
  @IsString()
  startTime: string;

  @Field()
  @IsString()
  endTime: string;

  @Field()
  @IsString()
  @MaxLength(200)
  cause: string;

  @Field(() => Int)
  @IsNumber()
  @Min(0)
  hoursLost: number;
}

@InputType()
export class WorkshopTimeRecordInput {
  @Field()
  @IsDateString()
  date: string;

  @Field()
  @IsString()
  startTime: string;

  @Field()
  @IsString()
  endTime: string;

  @Field()
  @IsString()
  @MaxLength(200)
  activity: string;

  @Field(() => Int)
  @IsNumber()
  @Min(0)
  hours: number;

  @Field(() => [InterruptionRecordInput], { nullable: true })
  @IsOptional()
  interruptions?: InterruptionRecordInput[];
}

@InputType()
export class CreateNt2Input {
  @Field()
  @IsString()
  @MaxLength(50)
  workOrderNumber: string;

  @Field()
  @IsString()
  @MaxLength(20)
  sigla: string;

  @Field()
  @IsString()
  @MaxLength(100)
  workshop: string;

  @Field()
  @IsDateString()
  startDate: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsDateString()
  endDate?: string;

  @Field()
  @IsString()
  @MaxLength(2000)
  requestedWork: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  technicalConclusions?: string;

  @Field(() => [LaborRecordInput], { nullable: true })
  @IsOptional()
  labors?: LaborRecordInput[];

  @Field(() => [MaterialRecordInput], { nullable: true })
  @IsOptional()
  materials?: MaterialRecordInput[];

  @Field(() => [WorkshopTimeRecordInput], { nullable: true })
  @IsOptional()
  workshopTimes?: WorkshopTimeRecordInput[];

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0)
  laborCost?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0)
  materialsCost?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0)
  workshopOverheadCost?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0)
  totalCost?: number;

  @Field({ nullable: true })
  @IsOptional()
  @IsEnum(['OPEN', 'IN_PROCESS', 'FINISHED', 'INVOICED'])
  status?: 'OPEN' | 'IN_PROCESS' | 'FINISHED' | 'INVOICED';
}
