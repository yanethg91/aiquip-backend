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
import { CreateWorkOrderC32AInput } from './create-work-order-c32a.input';
import { GeneralMessages } from '../../../../config/util/messages/general.messages';

@InputType()
export class UpdateWorkOrderC32AInput extends PartialType(
  CreateWorkOrderC32AInput,
) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('WorkOrderC32A id'),
  })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  id: string;

  @Field({ description: 'Fecha de la orden de trabajo', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsString()
  @MaxLength(20)
  date?: string;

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

  @Field({ description: 'Empresa', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsString()
  @MaxLength(100)
  company?: string;

  @Field({ description: 'Brigada', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsString()
  @MaxLength(50)
  brigade?: string;

  @Field({ description: 'Tipo de trabajo', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsString()
  @MaxLength(100)
  work?: string;

  @Field({ description: 'Operador', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsString()
  @MaxLength(100)
  operator?: string;

  @Field({ description: 'Chapilla', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsString()
  @MaxLength(50)
  chapilla?: string;

  @Field(() => JsonScalar, {
    description: 'Operaciones (hasta 7)',
    nullable: true,
  })
  @AutoMap()
  @IsOptional()
  operations?: any;

  @Field(() => Float, {
    description: 'Combustible suministrado (litros)',
    nullable: true,
  })
  @AutoMap()
  @IsOptional()
  @IsNumber()
  fuelSupplied?: number;

  @Field(() => Float, { description: 'FHE diario calculado', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsNumber()
  fheDaily?: number;
}
