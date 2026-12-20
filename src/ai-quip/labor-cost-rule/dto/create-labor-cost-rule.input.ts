import { Field, InputType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsNumber, IsString, MaxLength } from 'class-validator';

@InputType()
export class CreateLaborCostRuleInput {
  @Field({ description: 'Codigo unico de la regla', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(50)
  code: string;

  @Field({
    description: 'Nombre de la regla de costo de mano de obra',
    nullable: false,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(150)
  name: string;

  @Field({
    description: 'Moneda del valor (VES, USD, etc.)',
    nullable: false,
    defaultValue: 'VES',
  })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(10)
  currency: string;

  @Field(() => Number, { description: 'Valor de la regla', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsNumber()
  value: number;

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
