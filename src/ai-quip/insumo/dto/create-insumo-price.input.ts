import { Field, Float, ID, InputType } from '@nestjs/graphql';
import { IsNumber, IsUUID, IsDateString } from 'class-validator';

@InputType()
export class CreateInsumoPriceInput {
  @Field(() => String, { description: 'ID del insumo' })
  @IsUUID()
  insumoId: string;

  @Field(() => Float, { description: 'Valor del precio' })
  @IsNumber()
  price: number;

  @Field(() => String, { description: 'Fecha desde la cual rige (YYYY-MM-DD)' })
  @IsDateString()
  startDate: string;
}
