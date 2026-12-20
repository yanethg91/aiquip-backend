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
import { CreateAnalysisC38_2Input } from './create-analysis-c38-2.input';
import { GeneralMessages } from '../../../../config/util/messages/general.messages';

@InputType()
export class UpdateAnalysisC38_2Input extends PartialType(
  CreateAnalysisC38_2Input,
) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('AnalysisC38_2 id'),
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
