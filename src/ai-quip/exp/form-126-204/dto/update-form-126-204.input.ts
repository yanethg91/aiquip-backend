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
  IsNumber,
  IsBoolean,
} from 'class-validator';
import { CreateForm126_204Input } from './create-form-126-204.input';
import { GeneralMessages } from '../../../../config/util/messages/general.messages';

@InputType()
export class UpdateForm126_204Input extends PartialType(
  CreateForm126_204Input,
) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('Form126_204 id'),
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

  @Field({ description: 'Trimestre (1-4)', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(4)
  quarter?: number;

  @Field({ description: 'Código de equipo', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsString()
  @MaxLength(50)
  equipmentCode?: string;

  @Field({ description: 'FHB', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsNumber()
  fhb?: number;

  @Field({ description: 'FHE', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsNumber()
  fhe?: number;

  @Field(() => JsonScalar, {
    description: 'Columnas 1-11 del formulario',
    nullable: true,
  })
  @AutoMap()
  @IsOptional()
  columns1To11?: any;

  @Field({
    description: 'Validación lógica-aritmética FHE >= FHB',
    nullable: true,
  })
  @AutoMap()
  @IsOptional()
  @IsBoolean()
  isValid?: boolean;
}
