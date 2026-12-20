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
export class ScheduledWorkInput {
  @Field()
  @IsString()
  @MaxLength(20)
  sigla: string;

  @Field()
  @IsString()
  @MaxLength(50)
  workOrderNumber: string;

  @Field()
  @IsDateString()
  plannedStartDate: string;

  @Field()
  @IsDateString()
  plannedEndDate: string;

  @Field(() => [Int])
  @IsOptional()
  assignedWorkers?: number[];

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(1)
  priority?: number;
}

@InputType()
export class CreateNt4Input {
  @Field()
  @IsString()
  @MaxLength(100)
  workshop: string;

  @Field()
  @IsString()
  @MaxLength(20)
  period: string;

  @Field(() => [ScheduledWorkInput], { nullable: true })
  @IsOptional()
  scheduledWork?: ScheduledWorkInput[];

  @Field()
  @IsDateString()
  issueDate: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsEnum(['PLANNED', 'IN_PROGRESS', 'COMPLETED'])
  status?: 'PLANNED' | 'IN_PROGRESS' | 'COMPLETED';
}
