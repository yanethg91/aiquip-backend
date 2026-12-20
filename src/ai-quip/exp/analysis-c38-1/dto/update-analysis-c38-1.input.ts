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
import { CreateAnalysisC38_1Input } from './create-analysis-c38-1.input';
import { GeneralMessages } from '../../../../config/util/messages/general.messages';

@InputType()
export class UpdateAnalysisC38_1Input extends PartialType(
  CreateAnalysisC38_1Input,
) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('AnalysisC38_1 id'),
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

  @Field(() => Float, { description: 'Fondo horario bruto', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsNumber()
  grossHourlyFund?: number;

  @Field(() => Float, { description: 'FHE', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsNumber()
  fhe?: number;

  @Field(() => Float, { description: 'Horas productivas', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsNumber()
  productiveHours?: number;

  @Field(() => Float, {
    description: 'Otros tiempos productivos',
    nullable: true,
  })
  @AutoMap()
  @IsOptional()
  @IsNumber()
  otherProductiveTimes?: number;

  @Field(() => Float, { description: 'Interrupción RG', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsNumber()
  rg?: number;

  @Field(() => Float, { description: 'Interrupción MTO', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsNumber()
  mto?: number;

  @Field(() => JsonScalar, {
    description: 'Interrupciones con claves oficiales',
    nullable: true,
  })
  @AutoMap()
  @IsOptional()
  interruptions?: any;
}
