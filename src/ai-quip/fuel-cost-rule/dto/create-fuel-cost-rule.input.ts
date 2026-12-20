import { Field, InputType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsNumber, IsString, MaxLength } from 'class-validator';

@InputType()
export class CreateFuelCostRuleInput {
  @Field({ description: 'Codigo unico de la regla', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(50)
  code: string;

  @Field({
    description: 'Nombre de la regla de costo de combustible',
    nullable: false,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(150)
  name: string;

  @Field(() => Number, { description: 'Consumo por hora', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsNumber()
  consumptionPerHour: number;

  @Field(() => Number, { description: 'Precio por unidad', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsNumber()
  pricePerUnit: number;

  @Field({
    description: 'Moneda del precio',
    nullable: false,
    defaultValue: 'VES',
  })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(10)
  currency: string;

  @Field(() => String, {
    description: 'Fecha de vigencia (YYYY-MM-DD)',
    nullable: false,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  effectiveDate: string;

  @Field({
    description: 'Indica si la regla esta activa',
    nullable: false,
    defaultValue: true,
  })
  @AutoMap()
  isActive: boolean;
}
