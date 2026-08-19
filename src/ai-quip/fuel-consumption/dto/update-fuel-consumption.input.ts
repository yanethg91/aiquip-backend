import { Field, Float, InputType, PartialType } from '@nestjs/graphql';
import { CreateFuelConsumptionInput } from './create-fuel-consumption.input';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsNumber, IsOptional, IsUUID } from 'class-validator';

@InputType()
export class UpdateFuelConsumptionInput extends PartialType(
  CreateFuelConsumptionInput,
) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('FuelConsumption id'),
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  id: string;

  @Field(() => String, { description: 'ID del tipo de equipo', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsUUID()
  equipmentTypeId?: string;

  @Field(() => Float, { description: 'Valor de consumo', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsNumber()
  consumptionValue?: number;
}
