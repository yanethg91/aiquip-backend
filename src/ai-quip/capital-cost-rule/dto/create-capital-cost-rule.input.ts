import { Field, InputType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsNumber, IsString, MaxLength } from 'class-validator';

@InputType()
export class CreateCapitalCostRuleInput {
  @Field({ description: 'Codigo unico de la regla', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(50)
  code: string;

  @Field({
    description: 'Nombre de la regla de costo de capital',
    nullable: false,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(150)
  name: string;

  @Field(() => Number, {
    description: 'Tasa de interes anual (ej: 0.12 = 12%)',
    nullable: false,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsNumber()
  annualInterestRate: number;

  @Field(() => Number, {
    description: 'Fraccion financiada (ej: 0.8 = 80%)',
    nullable: false,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsNumber()
  financedPercentage: number;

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
