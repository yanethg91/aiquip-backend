import { Field, InputType, Int } from '@nestjs/graphql';
import {
  IsDateString,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

@InputType()
export class CreateMtp8Input {
  @Field()
  @IsString()
  @MaxLength(20)
  sigla: string;

  @Field()
  @IsString()
  @MaxLength(50)
  partCode: string;

  @Field()
  @IsString()
  @MaxLength(200)
  description: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  drawingNumber?: string;

  @Field(() => Int)
  @IsNumber()
  @Min(1)
  quantity: number;

  @Field()
  @IsDateString()
  requiredDate: string;

  @Field()
  @IsString()
  @MaxLength(100)
  supplyResponsible: string;

  @Field({ nullable: true })
  @IsOptional()
  checkedInWarehouse?: boolean;

  @Field({ nullable: true })
  @IsOptional()
  @IsDateString()
  warehouseCheckDate?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  purchaseManagement?: string;

  @Field({ nullable: true })
  @IsOptional()
  partsSecured?: boolean;

  @Field({ nullable: true })
  @IsOptional()
  @IsDateString()
  securedDate?: string;
}
