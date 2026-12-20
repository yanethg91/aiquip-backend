import { Field, InputType } from '@nestjs/graphql';
import {
  IsOptional,
  IsString,
  MaxLength,
  IsInt,
  Min,
  IsNumber,
} from 'class-validator';

@InputType()
export class CreateInvWeeklyParalysisInput {
  @Field()
  @IsString()
  @MaxLength(20)
  entityCode: string;

  @Field()
  @IsString()
  @MaxLength(20)
  typeCode: string;

  @Field()
  @IsInt()
  @Min(1)
  weekNumber: number;

  @Field()
  @IsString()
  @MaxLength(10)
  year: string;

  @Field({ defaultValue: 0 })
  @IsOptional()
  @IsInt()
  @Min(0)
  totalInventory: number;

  @Field({ defaultValue: 0 })
  @IsOptional()
  @IsInt()
  @Min(0)
  paralyzedInventory: number;

  @Field({ defaultValue: 0 })
  @IsOptional()
  @IsInt()
  @Min(0)
  activePark: number;

  @Field({ defaultValue: 0 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  inventoryValue: number;
}
