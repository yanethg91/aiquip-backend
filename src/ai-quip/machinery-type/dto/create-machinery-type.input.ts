import { Field, InputType } from '@nestjs/graphql';
import { MachineryTypeRules } from '../../../config/rules/machinery-type.rules';
import { AutoMap } from '@automapper/classes';
import {
  IsNotEmpty,
  IsString,
  MaxLength,
  Validate,
} from '@nestjs/class-validator';
import { NotNumberStringValidator } from '@ai-package/nest-common';

@InputType()
export class CreateMachineryTypeInput {
  @Field({
    description: 'Nombre completo del tipo de maquinaria',
    nullable: MachineryTypeRules.nameNull,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(MachineryTypeRules.nameLength)
  @Validate(NotNumberStringValidator)
  name: string;

  @Field({
    description: 'Codigo del tipo de maquinaria',
    nullable: false,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(30)
  code: string;
}
