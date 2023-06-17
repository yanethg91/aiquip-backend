import { AutoMap } from '@automapper/classes';
import { InputType, Field } from '@nestjs/graphql';
import {
  IsNotEmpty,
  IsString,
  MaxLength,
  Validate,
} from '@nestjs/class-validator';
import { NotNumberStringValidator } from '../../../config/custom-class-validators/not-number-string.validator';
import { MachinaryTypeRules } from 'src/config/rules/machinary-type.rules';

@InputType()
export class CreateMachinaryTypeInput {
  @Field({
    description: 'Nombre completo del tipo de maquinaria',
    nullable: MachinaryTypeRules.nameNull,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(MachinaryTypeRules.nameLength)
  @Validate(NotNumberStringValidator)
  name: string;
}
