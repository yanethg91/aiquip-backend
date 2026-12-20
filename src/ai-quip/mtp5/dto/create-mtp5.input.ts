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
export class MotorRecordInput {
  @Field()
  @IsString()
  @MaxLength(100)
  brand: string;

  @Field()
  @IsString()
  @MaxLength(100)
  model: string;

  @Field()
  @IsString()
  @MaxLength(50)
  series: string;

  @Field(() => Int)
  @IsNumber()
  @Min(0)
  rpm: number;

  @Field(() => Int)
  @IsNumber()
  @Min(0)
  power: number;

  @Field()
  @IsDateString()
  installationDate: string;
}

@InputType()
export class MotorSubstitutionInput {
  @Field(() => MotorRecordInput)
  previousMotor: MotorRecordInput;

  @Field(() => MotorRecordInput)
  newMotor: MotorRecordInput;

  @Field()
  @IsDateString()
  substitutionDate: string;

  @Field()
  @IsString()
  @MaxLength(200)
  reason: string;
}

@InputType()
export class AggregateRecordInput {
  @Field()
  @IsString()
  @MaxLength(100)
  name: string;

  @Field()
  @IsString()
  @MaxLength(100)
  brand: string;

  @Field()
  @IsString()
  @MaxLength(100)
  model: string;

  @Field()
  @IsString()
  @MaxLength(50)
  series: string;

  @Field()
  @IsDateString()
  installationDate: string;

  @Field()
  @IsEnum(['ACTIVE', 'REPLACED', 'REMOVED'])
  status: 'ACTIVE' | 'REPLACED' | 'REMOVED';
}

@InputType()
export class AccessoryRecordInput {
  @Field()
  @IsString()
  @MaxLength(100)
  name: string;

  @Field()
  @IsString()
  @MaxLength(50)
  code: string;

  @Field()
  @IsDateString()
  installationDate: string;

  @Field()
  @IsEnum(['ACTIVE', 'REMOVED'])
  status: 'ACTIVE' | 'REMOVED';
}

@InputType()
export class CreateMtp5Input {
  @Field()
  @IsString()
  @MaxLength(20)
  sigla: string;

  @Field(() => MotorRecordInput, { nullable: true })
  @IsOptional()
  mainMotor?: MotorRecordInput;

  @Field(() => [MotorSubstitutionInput], { nullable: true })
  @IsOptional()
  motorSubstitutions?: MotorSubstitutionInput[];

  @Field(() => [AggregateRecordInput], { nullable: true })
  @IsOptional()
  majorAggregates?: AggregateRecordInput[];

  @Field(() => [AccessoryRecordInput], { nullable: true })
  @IsOptional()
  accessories?: AccessoryRecordInput[];
}
