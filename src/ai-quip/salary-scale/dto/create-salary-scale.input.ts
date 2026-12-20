import { Field, InputType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import {
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsString,
  MaxLength,
} from 'class-validator';
import { SalaryScaleGrade } from '../entities/salary-scale.entity';

@InputType()
export class CreateSalaryScaleInput {
  @Field({ description: 'Código único de la escala', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(50)
  code: string;

  @Field({ description: 'Nombre descriptivo de la escala', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(150)
  name: string;

  @Field(() => SalaryScaleGrade, {
    description: 'Grado de la escala salarial (II a XIII)',
    nullable: false,
  })
  @AutoMap()
  @IsEnum(SalaryScaleGrade)
  @IsNotEmpty()
  grade: SalaryScaleGrade;

  @Field(() => Number, { description: 'Tarifa horaria base', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsNumber()
  hourlyRate: number;

  @Field({
    description: 'Incluye cargos: vacaciones, SS, antigüedad',
    nullable: false,
    defaultValue: true,
  })
  @AutoMap()
  @IsNotEmpty()
  includesCharges: boolean;

  @Field(() => String, {
    description: 'Fecha de vigencia (YYYY-MM-DD)',
    nullable: false,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  effectiveDate: string;
}
