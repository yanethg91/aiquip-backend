import { Field, InputType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import {
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsString,
  MaxLength,
} from 'class-validator';
import { RepairCategory } from '../entities/repair-coeff.entity';

@InputType()
export class CreateRepairCoeffInput {
  @Field({ description: 'Código único del coeficiente', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(50)
  code: string;

  @Field({ description: 'Nombre del coeficiente', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(150)
  name: string;

  @Field(() => Number, {
    description: 'Valor del coeficiente (0.9 o 1.0)',
    nullable: false,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsNumber()
  value: number;

  @Field(() => RepairCategory, {
    description: 'Categoría: TERRESTRE o MARITIMO',
    nullable: false,
  })
  @AutoMap()
  @IsEnum(RepairCategory)
  @IsNotEmpty()
  category: RepairCategory;
}
