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
export class CreateWorkOrderC32AInput {
  @Field({ description: 'Fecha de la orden de trabajo', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(20)
  date: string;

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

  @Field({ description: 'Empresa', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(100)
  company: string;

  @Field({ description: 'Brigada', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(50)
  brigade: string;

  @Field({ description: 'Tipo de trabajo', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(100)
  work: string;

  @Field({ description: 'Operador', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(100)
  operator: string;

  @Field({ description: 'Chapilla', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(50)
  chapilla: string;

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
