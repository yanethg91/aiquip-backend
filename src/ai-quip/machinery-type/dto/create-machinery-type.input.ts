import { AutoMap } from '@automapper/classes';
import { Field, InputType } from '@nestjs/graphql';
import {
  IsNotEmpty,
  IsString,
  MaxLength,
  Validate,
} from '@nestjs/class-validator';
import { NotNumberStringValidator } from '@ai-package/nest-common';
import { MachineryTypeRules } from 'src/config/rules/Machinery-type.rules';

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
}
