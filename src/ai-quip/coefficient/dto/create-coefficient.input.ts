import { Field, InputType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import {
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';
import { CoefficientType } from '../entities/coefficient.entity';

@InputType()
export class CreateCoefficientInput {
  @Field(() => CoefficientType, {
    description: 'Tipo de coeficiente',
    nullable: false,
  })
  @AutoMap()
  @IsEnum(CoefficientType)
  @IsNotEmpty()
  type: CoefficientType;

  @Field({ description: 'Nombre descriptivo del coeficiente', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(150)
  name: string;

  @Field(() => Number, {
    description: 'Valor numérico del coeficiente',
    nullable: false,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsNumber()
  value: number;

  @Field({ description: 'Descripción', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsString()
  @MaxLength(255)
  description?: string;
}
