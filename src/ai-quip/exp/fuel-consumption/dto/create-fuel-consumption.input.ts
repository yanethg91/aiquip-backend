import { AutoMap } from '@automapper/classes';
import { Field, Float, InputType } from '@nestjs/graphql';
import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

@InputType()
export class CreateFuelConsumptionInput {
  @Field({ description: 'Código de equipo', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(50)
  equipmentCode: string;

  @Field({ description: 'Marca-Modelo', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(100)
  brandModel: string;

  @Field({ description: 'Tipo de equipo', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(50)
  equipmentType: string;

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
