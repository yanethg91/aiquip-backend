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
export class CreateBalanceModel1Input {
  @Field()
  @IsString()
  @MaxLength(20)
  entityCode: string;

  @Field()
  @IsString()
  @MaxLength(20)
  provinceCode: string;

  @Field()
  @IsString()
  @MaxLength(10)
  year: string;

  @Field()
  @IsEnum(['BASE', 'PLAN'])
  periodType: 'BASE' | 'PLAN';

  @Field()
  @IsString()
  @MaxLength(50)
  equipmentCode: string;

  @Field()
  @IsString()
  @MaxLength(50)
  equipmentType: string;

  @Field()
  @IsString()
  @MaxLength(100)
  brandModel: string;

  @Field()
  @IsString()
  @MaxLength(50)
  country: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  technicalParams?: any;

  @Field(() => Int)
  @IsNumber()
  @Min(0)
  unitPrice: number;

  @Field(() => Int)
  @IsNumber()
  @Min(0)
  consumptionIndex: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0)
  totalInventory?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0)
  paralyzedInventory?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0)
  activePark?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0)
  baseYearQuantity?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0)
  baseYearValue?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0)
  surplus?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0)
  writeOffs?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0)
  replacement?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0)
  expansion?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0)
  planYearTotalNeed?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0)
  planYearToRepair?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0)
  age0_4?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0)
  age5_9?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0)
  age10_14?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0)
  age15plus?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0)
  planInventoryValue?: number;

  @Field({ nullable: true })
  @IsOptional()
  isFrozen?: boolean;
}
