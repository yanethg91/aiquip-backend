import { Field, Float, InputType, PartialType } from '@nestjs/graphql';
import { CreateGreaseConsumptionInput } from './create-grease-consumption.input';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsNumber, IsOptional, IsUUID } from 'class-validator';

@InputType()
export class UpdateGreaseConsumptionInput extends PartialType(
  CreateGreaseConsumptionInput,
) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('GreaseConsumption id'),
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

  @Field(() => Float, { description: 'Consumo < 100 HP', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsNumber()
  consumptionUnder100?: number;

  @Field(() => Float, { description: 'Consumo 100-150 HP', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsNumber()
  consumption100to150?: number;

  @Field(() => Float, { description: 'Consumo 150-200 HP', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsNumber()
  consumption150to200?: number;

  @Field(() => Float, { description: 'Consumo > 200 HP', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsNumber()
  consumptionOver200?: number;
}
