import { Field, ID, InputType } from '@nestjs/graphql';
import {
  IsOptional,
  IsString,
  MaxLength,
  IsUUID,
  IsEnum,
} from 'class-validator';
import { InsumoClassification } from '../entities/insumo-classification.enum';

@InputType()
export class UpdateInsumoInput {
  @Field(() => String, { description: 'ID del insumo' })
  @IsUUID()
  id: string;

  @Field({ description: 'Descripción del insumo', nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(150)
  description?: string;

  @Field(() => InsumoClassification, {
    description: 'Clasificación',
    nullable: true,
  })
  @IsOptional()
  @IsEnum(InsumoClassification)
  classification?: InsumoClassification;
}
