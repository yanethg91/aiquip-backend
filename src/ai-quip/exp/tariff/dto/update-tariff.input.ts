import { AutoMap } from '@automapper/classes';
import { Field, InputType, PartialType } from '@nestjs/graphql';
import { JsonScalar } from '../../../../config/graphql/json.scalars';
import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';
import { CreateTariffInput } from './create-tariff.input';
import { GeneralMessages } from '../../../../config/util/messages/general.messages';

@InputType()
export class UpdateTariffInput extends PartialType(CreateTariffInput) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('Tariff id'),
  })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  id: string;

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

  @Field(() => JsonScalar, {
    description: '15 columnas de la tarifa horaria',
    nullable: true,
  })
  @AutoMap()
  @IsOptional()
  columns1To15?: any;

  @Field({ description: 'Con operador', nullable: true })
  @AutoMap()
  @IsOptional()
  withOperator?: boolean;

  @Field({ description: 'Sin operador', nullable: true })
  @AutoMap()
  @IsOptional()
  withoutOperator?: boolean;

  @Field({ description: 'Con combustible', nullable: true })
  @AutoMap()
  @IsOptional()
  withFuel?: boolean;

  @Field({ description: 'Sin combustible', nullable: true })
  @AutoMap()
  @IsOptional()
  withoutFuel?: boolean;
}
