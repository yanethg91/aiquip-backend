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
export class CreateTaxTypeInput {
  @Field({ description: 'Código único del tipo de impuesto', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(50)
  code: string;

  @Field({ description: 'Nombre del impuesto', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(150)
  name: string;

  @Field(() => Number, {
    description: 'Monto anual del impuesto',
    nullable: false,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsNumber()
  annualAmount: number;

  @Field({ description: 'Descripción', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsString()
  @MaxLength(255)
  description?: string;
}
