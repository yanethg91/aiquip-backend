import { Field, InputType, PartialType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import {
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';
import { CreateSalaryScaleInput } from './create-salary-scale.input';
import { SalaryScaleGrade } from '../entities/salary-scale.entity';

@InputType()
export class UpdateSalaryScaleInput extends PartialType(CreateSalaryScaleInput) {
  @Field(() => String, { description: 'ID de la escala', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  id: string;
}