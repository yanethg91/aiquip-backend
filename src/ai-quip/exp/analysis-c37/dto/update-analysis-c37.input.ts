import { AutoMap } from '@automapper/classes';
import { Field, Float, InputType, PartialType } from '@nestjs/graphql';
import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';
import { CreateAnalysisC37Input } from './create-analysis-c37.input';
import { GeneralMessages } from '../../../../config/util/messages/general.messages';

@InputType()
export class UpdateAnalysisC37Input extends PartialType(
  CreateAnalysisC37Input,
) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('AnalysisC37 id'),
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

  @Field(() => Float, { description: 'Rendimiento real', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsNumber()
  realPerformance?: number;

  @Field(() => Float, {
    description: 'Porcentaje de cumplimiento de norma',
    nullable: true,
  })
  @AutoMap()
  @IsOptional()
  @IsNumber()
  normCompliancePercent?: number;
}
