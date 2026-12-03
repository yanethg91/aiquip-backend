import { Field, InputType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength } from 'class-validator';

@InputType()
export class CreateInsuranceRateInput {
  @Field({ description: 'Código único de la tasa de seguro', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(50)
  code: string;

  @Field({ description: 'Nombre de la tasa de seguro', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(150)
  name: string;

  @Field(() => Number, { description: 'Tasa (ej: 0.03 = 3%)', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsNumber()
  rate: number;

  @Field(() => String, { description: 'Fecha de vigencia (YYYY-MM-DD)', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  effectiveDate: string;
}