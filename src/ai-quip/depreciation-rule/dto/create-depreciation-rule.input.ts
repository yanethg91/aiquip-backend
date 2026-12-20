import { Field, InputType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsNumber, IsString, MaxLength } from 'class-validator';

@InputType()
export class CreateDepreciationRuleInput {
  @Field({ description: 'Codigo unico de la regla', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(50)
  code: string;

  @Field({ description: 'Nombre de la regla de depreciacion', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(150)
  name: string;

  @Field(() => Number, {
    description: 'Tasa anual (ej: 0.10 = 10%)',
    nullable: false,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsNumber()
  annualRate: number;

  @Field(() => Number, {
    description: 'Valor residual porcentual',
    nullable: false,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsNumber()
  residualValuePercentage: number;

  @Field(() => Number, { description: 'Vida util en anos', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  usefulLifeYears: number;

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
