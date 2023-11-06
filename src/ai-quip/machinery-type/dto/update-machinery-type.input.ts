import { Field, InputType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';
import {
  IsNotEmpty,
  IsUUID,
  MaxLength,
  Validate,
} from '@nestjs/class-validator';
import { MachineryTypeRules } from '../../../config/rules/machinery-type.rules';
import { NotNumberStringValidator } from '@ai-package/nest-common';
import { ValidateIf } from 'class-validator';

@InputType()
export class UpdateMachineryTypeInput {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('MachinaryType id'),
  })
  @AutoMap()
  @IsUUID()
  @IsNotEmpty()
  id: string;

  @Field({
    nullable: true,
    description: 'Nombre completo del tipo de maquinaria',
  })
  @AutoMap()
  @MaxLength(MachineryTypeRules.nameLength)
  @Validate(NotNumberStringValidator)
  @ValidateIf((object, value) => value !== undefined || null)
  name?: string;

  @Field({
    description: 'Codigo del tipo de maquinaria',
    nullable: false,
  })
  @AutoMap()
  @MaxLength(30)
  @ValidateIf((object, value) => value !== undefined || null)
  code?: string;
}
