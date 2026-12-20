import { Field, InputType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

@InputType()
export class CreateRepairRuleInput {
  @Field({ description: 'Codigo unico de la regla', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(50)
  code: string;

  @Field({ description: 'Nombre de la regla de reparacion', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(150)
  name: string;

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
