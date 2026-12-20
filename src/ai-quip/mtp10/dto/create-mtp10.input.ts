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
export class CreateMtp10Input {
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
  plannedDate: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsDateString()
  arrivalDate?: string;

  @Field({ nullable: true })
  @IsOptional()
  arrivalTime?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsDateString()
  departureDate?: string;

  @Field({ nullable: true })
  @IsOptional()
  departureTime?: string;

  @Field()
  @IsString()
  @MaxLength(50)
  workOrderNumber: string;

  @Field()
  @IsEnum(['MTL', 'MTPD', 'REPAIR', 'BREAKDOWN'])
  serviceToExecute: 'MTL' | 'MTPD' | 'REPAIR' | 'BREAKDOWN';

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0)
  kmCycle?: number;

  @Field(() => [String], { nullable: true })
  @IsOptional()
  coincidentLubrications?: string[];

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0)
  previousRGCount?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0)
  accumulatedSinceLastRG?: number;

  @Field({ nullable: true })
  @IsOptional()
  @IsDateString()
  lastRGDate?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsDateString()
  lastMotorDate?: string;

  @Field({ nullable: true })
  @IsOptional()
  sentToEnterprise30Days?: boolean;

  @Field({ nullable: true })
  @IsOptional()
  @IsDateString()
  sentToEnterpriseDate?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsEnum(['PENDING', 'SENT', 'EXECUTED', 'CANCELLED'])
  status?: 'PENDING' | 'SENT' | 'EXECUTED' | 'CANCELLED';
}
