import { Field, InputType, Int } from '@nestjs/graphql';
import {
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

@InputType()
export class CreateMtp9Input {
  @Field()
  @IsString()
  @MaxLength(100)
  brandModel: string;

  @Field()
  @IsEnum(['MTL', 'MTPD', 'MEDIUM_REPAIR', 'RG'])
  serviceType: 'MTL' | 'MTPD' | 'MEDIUM_REPAIR' | 'RG';

  @Field()
  @IsString()
  @MaxLength(10)
  year: string;

  @Field()
  @IsString()
  @MaxLength(10)
  month: string;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0)
  monthlyPlan?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0)
  realNeed?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0)
  executed?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0)
  planCompliance?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0)
  needResponse?: number;
}
