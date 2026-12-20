import { AutoMap } from '@automapper/classes';
import { Field, InputType, PartialType } from '@nestjs/graphql';
import { JsonScalar } from '../../../../config/graphql/json.scalars';
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  IsInt,
  Min,
  Max,
} from 'class-validator';
import { CreateForm126_254Input } from './create-form-126-254.input';
import { GeneralMessages } from '../../../../config/util/messages/general.messages';

@InputType()
export class UpdateForm126_254Input extends PartialType(
  CreateForm126_254Input,
) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('Form126_254 id'),
  })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  id: string;

  @Field({ description: 'Año', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsInt()
  @Min(1900)
  @Max(2100)
  year?: number;

  @Field({ description: 'Código de equipo', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsString()
  @MaxLength(50)
  equipmentCode?: string;

  @Field(() => JsonScalar, {
    description: '33 indicadores del formulario 126-254',
    nullable: true,
  })
  @AutoMap()
  @IsOptional()
  indicators1To33?: any;
}
