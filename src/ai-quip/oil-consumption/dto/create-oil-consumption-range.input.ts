import { Field, Float, InputType } from '@nestjs/graphql';
import { IsNumber, IsUUID } from 'class-validator';

@InputType()
export class CreateOilConsumptionRangeInput {
  @Field(() => String, { description: 'ID de la tabla de consumo' })
  @IsUUID()
  oilConsumptionTableId: string;

  @Field(() => Float, { description: 'Potencia inferior del rango' })
  @IsNumber()
  powerInferior: number;

  @Field(() => Float, { description: 'Potencia superior del rango' })
  @IsNumber()
  powerSuperior: number;

  @Field(() => Float, { description: 'Valor de consumo para este rango' })
  @IsNumber()
  consumptionValue: number;
}
