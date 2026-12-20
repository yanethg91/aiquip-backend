import { AutoMap } from '@automapper/classes';
import { Field, Float, InputType, PartialType } from '@nestjs/graphql';
import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';
import { CreateFuelConsumptionInput } from './create-fuel-consumption.input';
import { GeneralMessages } from '../../../../config/util/messages/general.messages';

@InputType()
export class UpdateFuelConsumptionInput extends PartialType(
  CreateFuelConsumptionInput,
) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('FuelConsumption id'),
  })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  id: string;

  @Field({ description: 'Código de equipo', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsString()
  @MaxLength(50)
  equipmentCode?: string;

  @Field({ description: 'Marca-Modelo', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsString()
  @MaxLength(100)
  brandModel?: string;

  @Field({ description: 'Tipo de equipo', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsString()
  @MaxLength(50)
  equipmentType?: string;

  @Field(() => Float, { description: 'Litros consumidos', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsNumber()
  litersConsumed?: number;

  @Field(() => Float, { description: 'Comparación con norma', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsNumber()
  normComparison?: number;

  @Field(() => Float, {
    description: 'Rendimiento físico por litro',
    nullable: true,
  })
  @AutoMap()
  @IsOptional()
  @IsNumber()
  physicalPerformancePerLiter?: number;

  @Field({ description: 'Alerta de consumo excesivo', nullable: true })
  @AutoMap()
  @IsOptional()
  excessConsumptionAlert?: boolean;
}
