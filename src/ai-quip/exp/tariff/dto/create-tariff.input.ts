import { AutoMap } from '@automapper/classes';
import { Field, InputType } from '@nestjs/graphql';
import { JsonScalar } from '../../../../config/graphql/json.scalars';
import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

@InputType()
export class CreateTariffInput {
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
