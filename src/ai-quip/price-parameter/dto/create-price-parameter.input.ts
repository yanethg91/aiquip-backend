import { Field, InputType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

@InputType()
export class CreatePriceParameterInput {
  @Field({ description: 'Código único del parámetro', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(50)
  code: string;

  @Field({ description: 'Nombre del parámetro', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(150)
  name: string;

  @Field(() => Number, { description: 'Valor del parámetro', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsNumber()
  value: number;

  @Field({ description: 'Unidad (ej: $/L, $/kWh, $/kg)', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(50)
  unit: string;

  @Field(() => String, {
    description: 'Fecha de vigencia (YYYY-MM-DD)',
    nullable: false,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  effectiveDate: string;

  @Field({ description: 'Fuente del precio', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsString()
  @MaxLength(150)
  source?: string;
}
