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
export class CreateAnalysisC38_2Input {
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

  @Field(() => Float, { description: 'Coeficiente de turno', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsNumber()
  shiftCoefficient?: number;

  @Field(() => JsonScalar, {
    description: 'Indicadores porcentuales sobre FHE',
    nullable: true,
  })
  @AutoMap()
  @IsOptional()
  percentageIndicatorsOnFhe?: any;

  @Field(() => Float, {
    description: 'Utilización de capacidad',
    nullable: true,
  })
  @AutoMap()
  @IsOptional()
  @IsNumber()
  capacityUtilization?: number;

  @Field(() => Float, {
    description: 'Rendimiento por litro',
    nullable: true,
  })
  @AutoMap()
  @IsOptional()
  @IsNumber()
  performancePerLiter?: number;
}
