import { AutoMap } from '@automapper/classes';
import { Field, Float, InputType } from '@nestjs/graphql';
import { JsonScalar } from '../../../../config/graphql/json.scalars';
import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

@InputType()
export class CreateUtilizationC34Input {
  @Field({ description: 'Año', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(10)
  year: string;

  @Field({ description: 'Mes', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(10)
  month: string;

  @Field({ description: 'Código de equipo', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(50)
  equipmentCode: string;

  @Field({ description: 'Marca-Modelo', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(100)
  brandModel: string;

  @Field({ description: 'Tipo de equipo', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(50)
  equipmentType: string;

  @Field(() => Float, {
    description: 'Total de horas productivas',
    nullable: true,
  })
  @AutoMap()
  @IsOptional()
  @IsNumber()
  totalHoursProductive?: number;

  @Field(() => JsonScalar, {
    description: 'Columnas 1 a 15 de la utilización horaria',
    nullable: true,
  })
  @AutoMap()
  @IsOptional()
  columns1To15?: any;

  @Field(() => JsonScalar, {
    description: 'Revisiones lógico-aritméticas',
    nullable: true,
  })
  @AutoMap()
  @IsOptional()
  logicalArithmeticRevisions?: any;
}
