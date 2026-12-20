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
import { CreateAnalysisC35Input } from './create-analysis-c35.input';
import { GeneralMessages } from '../../../../config/util/messages/general.messages';

@InputType()
export class UpdateAnalysisC35Input extends PartialType(
  CreateAnalysisC35Input,
) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('AnalysisC35 id'),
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

  @Field({ description: 'Brigada', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsString()
  @MaxLength(50)
  brigade?: string;

  @Field(() => JsonScalar, {
    description: 'Tiempo cargable por trabajo',
    nullable: true,
  })
  @AutoMap()
  @IsOptional()
  chargeableTimeByWork?: any;

  @Field(() => JsonScalar, {
    description: 'Tiempo cargable por equipo',
    nullable: true,
  })
  @AutoMap()
  @IsOptional()
  chargeableTimeByEquipment?: any;

  @Field(() => Float, { description: 'Tarifa aplicada', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsNumber()
  tariffApplied?: number;

  @Field(() => JsonScalar, { description: 'Balanceo vertical', nullable: true })
  @AutoMap()
  @IsOptional()
  verticalBalancing?: any;

  @Field(() => JsonScalar, {
    description: 'Balanceo horizontal',
    nullable: true,
  })
  @AutoMap()
  @IsOptional()
  horizontalBalancing?: any;
}
