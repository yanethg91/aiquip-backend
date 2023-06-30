import { AutoMap } from '@automapper/classes';
import { Field, InputType, PartialType } from '@nestjs/graphql';
import {
  IsNotEmpty,
  IsUUID,
  MaxLength,
  Validate,
} from '@nestjs/class-validator';
import { NotNumberStringValidator } from '@ai-package/nest-common';
import { MachineryTypeRules } from 'src/config/rules/Machinery-type.rules';
import { CreateMachineryTypeInput } from './create-Machinery-type.input';
import { GeneralMessages } from 'src/config/util/messages/general.messages';

@InputType()
export class UpdateMachineryTypeInput extends PartialType(
  CreateMachineryTypeInput,
) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('MachineryType id'),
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
  name?: string;
}
