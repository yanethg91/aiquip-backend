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
import { CreateProductionC33Input } from './create-production-c33.input';
import { GeneralMessages } from '../../../../config/util/messages/general.messages';

@InputType()
export class UpdateProductionC33Input extends PartialType(
  CreateProductionC33Input,
) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('ProductionC33 id'),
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
