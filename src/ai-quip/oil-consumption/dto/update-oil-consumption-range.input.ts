import { Field, Float, InputType } from '@nestjs/graphql';
import { IsNumber, IsOptional, IsUUID } from 'class-validator';

@InputType()
export class UpdateOilConsumptionRangeInput {
  @Field(() => String, { description: 'ID del rango' })
  @IsUUID()
  id: string;

  @Field(() => Float, {
    description: 'Potencia inferior del rango',
    nullable: true,
  })
  @IsOptional()
  @IsNumber()
  powerInferior?: number;

  @Field(() => Float, {
    description: 'Potencia superior del rango',
    nullable: true,
  })
  @IsOptional()
  @IsNumber()
  powerSuperior?: number;

  @Field(() => Float, { description: 'Valor de consumo', nullable: true })
  @IsOptional()
  @IsNumber()
  consumptionValue?: number;
}
