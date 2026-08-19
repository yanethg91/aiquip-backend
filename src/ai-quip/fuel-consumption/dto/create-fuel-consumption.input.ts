import { Field, Float, InputType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import {
  IsNotEmpty,
  IsNumber,
  IsString,
  IsUUID,
  MaxLength,
} from 'class-validator';

@InputType()
export class CreateFuelConsumptionInput {
  @Field({ description: 'Descripción del consumo', nullable: false })
  @AutoMap()
  @MaxLength(150)
  @IsNotEmpty()
  @IsString()
  description: string;

  @Field(() => String, {
    description: 'ID del tipo de equipo',
    nullable: false,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  equipmentTypeId: string;

  @Field(() => Float, { description: 'Valor de consumo', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsNumber()
  consumptionValue: number;
}
