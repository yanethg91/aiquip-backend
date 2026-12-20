import { AutoMap } from '@automapper/classes';
import { Field, InputType } from '@nestjs/graphql';
import { JsonScalar } from '../../../../config/graphql/json.scalars';
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  IsInt,
  Min,
  Max,
  IsNumber,
} from 'class-validator';

@InputType()
export class CreateForm126_241Input {
  @Field({ description: 'Año', nullable: false })
  @AutoMap()
  @IsInt()
  @Min(1900)
  @Max(2100)
  year: number;

  @Field({ description: 'Trimestre (1-4)', nullable: false })
  @AutoMap()
  @IsInt()
  @Min(1)
  @Max(4)
  quarter: number;

  @Field({ description: 'Código de equipo', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(50)
  equipmentCode: string;

  @Field({ description: 'Producción física', nullable: false })
  @AutoMap()
  @IsNumber()
  physicalProduction: number;

  @Field(() => JsonScalar, {
    description: 'Columnas 1-11 del formulario',
    nullable: true,
  })
  @AutoMap()
  @IsOptional()
  columns1To11?: any;

  @Field({ description: 'Promedio de normas', nullable: false })
  @AutoMap()
  @IsNumber()
  averageNorm: number;
}
