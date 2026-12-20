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
export class CreateMtp12Input {
  @Field()
  @IsString()
  @MaxLength(50)
  brandModel: string;

  @Field()
  @IsString()
  @MaxLength(20)
  serviceCode: string;

  @Field()
  @IsString()
  @MaxLength(100)
  serviceName: string;

  @Field(() => Int)
  @IsNumber()
  @Min(0)
  intervalValue: number;

  @Field()
  @IsEnum(['HOURS', 'KM', 'LITERS'])
  intervalUnit: 'HOURS' | 'KM' | 'LITERS';

  @Field()
  @IsDateString()
  validFrom: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsDateString()
  validTo?: string;

  @Field()
  @IsString()
  @MaxLength(50)
  equipmentType: string;

  @Field({ nullable: true })
  @IsOptional()
  isActive?: boolean;
}
