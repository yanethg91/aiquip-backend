import { Field, InputType, Int } from '@nestjs/graphql';
import {
  Max,
  IsDateString,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

@InputType()
export class ConsumptionEquivalenceInput {
  @Field(() => Int)
  @IsNumber()
  @Min(1)
  @Max(4)
  number: 1 | 2 | 3 | 4;

  @Field()
  @IsDateString()
  date: string;

  @Field(() => Int)
  @IsNumber()
  @Min(0)
  theoreticalConsumption: number;

  @Field()
  @IsEnum(['LITERS_PER_HOUR', 'LITERS_PER_KM'])
  unit: 'LITERS_PER_HOUR' | 'LITERS_PER_KM';
}

@InputType()
export class UserAssignmentInput {
  @Field(() => Int)
  @IsNumber()
  personId: number;

  @Field()
  @IsEnum(['OPERATOR', 'DRIVER', 'SUPERVISOR'])
  role: 'OPERATOR' | 'DRIVER' | 'SUPERVISOR';

  @Field()
  @IsDateString()
  startDate: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsDateString()
  endDate?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  laborRecord?: string;
}

@InputType()
export class CreateMtp42Input {
  @Field()
  @IsString()
  @MaxLength(20)
  sigla: string;

  @Field()
  @IsEnum(['TRANSPORT', 'CONSTRUCTION', 'COMPLEMENTARY'])
  category: 'TRANSPORT' | 'CONSTRUCTION' | 'COMPLEMENTARY';

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0)
  complexity?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0)
  weight?: number;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  wheelsTires?: string;

  @Field()
  @IsEnum(['DIESEL', 'GASOLINE', 'ELECTRIC'])
  energyType: 'DIESEL' | 'GASOLINE' | 'ELECTRIC';

  @Field(() => [ConsumptionEquivalenceInput], { nullable: true })
  @IsOptional()
  consumptionEquivalences?: ConsumptionEquivalenceInput[];

  @Field(() => [UserAssignmentInput], { nullable: true })
  @IsOptional()
  userHistory?: UserAssignmentInput[];

  @Field()
  @IsDateString()
  expeditionDate: string;

  @Field({ nullable: true })
  @IsOptional()
  isActive?: boolean;
}
