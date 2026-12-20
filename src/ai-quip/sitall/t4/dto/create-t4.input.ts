import { Field, InputType } from '@nestjs/graphql';
import {
  IsDateString,
  IsEnum,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

@InputType()
export class CreateT4Input {
  @Field()
  @IsString()
  @MaxLength(100)
  workshop: string;

  @Field()
  @IsString()
  @MaxLength(20)
  sigla: string;

  @Field()
  @IsString()
  @MaxLength(50)
  componentNumber: string;

  @Field()
  @IsString()
  @MaxLength(50)
  costCenter: string;

  @Field()
  @IsDateString()
  tagDate: string;

  @Field()
  @IsString()
  @MaxLength(100)
  responsible: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsEnum(['IN_REPAIR', 'REPAIRED', 'SCRAPPED'])
  status?: 'IN_REPAIR' | 'REPAIRED' | 'SCRAPPED';
}
