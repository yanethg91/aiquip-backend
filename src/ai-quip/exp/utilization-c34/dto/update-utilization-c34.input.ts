import { AutoMap } from '@automapper/classes';
import { Field, Float, InputType, PartialType } from '@nestjs/graphql';
import { JsonScalar } from '../../../../config/graphql/json.scalars';
import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';
import { CreateUtilizationC34Input } from './create-utilization-c34.input';
import { GeneralMessages } from '../../../../config/util/messages/general.messages';

@InputType()
export class UpdateUtilizationC34Input extends PartialType(
  CreateUtilizationC34Input,
) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('UtilizationC34 id'),
  })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  id: string;

  @Field({ description: 'Año', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsString()
  @MaxLength(10)
  year?: string;

  @Field({ description: 'Mes', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsString()
  @MaxLength(10)
  month?: string;

  @Field({ description: 'Código de equipo', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsString()
  @MaxLength(50)
  equipmentCode?: string;

  @Field({ description: 'Marca-Modelo', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsString()
  @MaxLength(100)
  brandModel?: string;

  @Field({ description: 'Tipo de equipo', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsString()
  @MaxLength(50)
  equipmentType?: string;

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
