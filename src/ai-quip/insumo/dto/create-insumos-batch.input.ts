import { Field, InputType } from '@nestjs/graphql';
import { IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { InsumoClassification } from '../entities/insumo-classification.enum';

@InputType()
export class InsumoItemInput {
  @Field({ description: 'Descripción del insumo' })
  description: string;

  @Field(() => InsumoClassification, { description: 'Clasificación' })
  classification: InsumoClassification;

  @Field({ description: 'Precio inicial', nullable: true })
  price: number | null;

  @Field({ description: 'Fecha de inicio', nullable: true })
  startDate: string | null;
}

@InputType()
export class CreateInsumosBatchInput {
  @Field(() => [InsumoItemInput], { description: 'Lista de insumos a crear' })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => InsumoItemInput)
  items: InsumoItemInput[];
}
