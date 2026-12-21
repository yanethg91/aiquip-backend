import { Field, ID, InputType } from '@nestjs/graphql';
import {
  IsEnum,
  IsString,
  MaxLength,
  IsArray,
  IsUUID,
  IsOptional,
} from 'class-validator';
import { InsumoClassification } from '../entities/insumo-classification.enum';

@InputType()
export class CreateInsumoInput {
  @Field({ description: 'Descripción del insumo' })
  @IsString()
  @MaxLength(150)
  description: string;

  @Field(() => InsumoClassification, { description: 'Clasificación' })
  @IsEnum(InsumoClassification)
  classification: InsumoClassification;

  @Field(() => [String], {
    description: 'IDs de los items de nomenclador seleccionados',
    nullable: true,
  })
  @IsOptional()
  @IsArray()
  @IsUUID('4', { each: true })
  nomenclatorItemIds?: string[];
}
