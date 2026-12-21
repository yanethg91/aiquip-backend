import { Field, Float, ID, ObjectType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { InsumoClassification } from '../entities/insumo-classification.enum';
import { InsumoPriceDto } from './insumo-price.dto';

@ObjectType()
export class InsumoDto {
  @Field(() => String, { description: 'ID' })
  @AutoMap()
  id: string;

  @Field({ description: 'Descripción del insumo' })
  @AutoMap()
  description: string;

  @Field(() => InsumoClassification, { description: 'Clasificación' })
  @AutoMap()
  classification: InsumoClassification;

  @Field(() => Float, { description: 'Precio vigente', nullable: true })
  currentPrice: number | null;

  @Field(() => [InsumoPriceDto], { description: 'Historial de precios' })
  @AutoMap(() => [InsumoPriceDto])
  prices: InsumoPriceDto[];
}
