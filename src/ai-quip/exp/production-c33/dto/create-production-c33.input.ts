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
export class CreateProductionC33Input {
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

  @Field(() => Float, { description: 'Producción por norma', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsNumber()
  productionByNorm?: number;

  @Field(() => Float, {
    description: 'Porcentaje de cumplimiento',
    nullable: true,
  })
  @AutoMap()
  @IsOptional()
  @IsNumber()
  percentageCompliance?: number;

  @Field(() => JsonScalar, {
    description: 'Totales mensuales por causal',
    nullable: true,
  })
  @AutoMap()
  @IsOptional()
  monthlyTotalsPerCausal?: any;

  @Field(() => Float, { description: 'Porcentaje vs FHE', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsNumber()
  percentageVsFhe?: number;
}
