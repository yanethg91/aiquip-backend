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
export class CreateMtp11Input {
  @Field()
  @IsString()
  @MaxLength(20)
  sigla: string;

  @Field()
  @IsDateString()
  date: string;

  @Field(() => Int)
  @IsNumber()
  @Min(0)
  fuelSupplied: number;

  @Field()
  @IsEnum(['DIESEL', 'GASOLINE'])
  fuelType: 'DIESEL' | 'GASOLINE';

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  supplier?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  observations?: string;
}
