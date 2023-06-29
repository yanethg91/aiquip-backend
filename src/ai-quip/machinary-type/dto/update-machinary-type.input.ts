import { AutoMap } from '@automapper/classes';
import { InputType, Field, PartialType } from '@nestjs/graphql';
import {
  IsNotEmpty,
  IsUUID,
  MaxLength,
  Validate,
} from '@nestjs/class-validator';
import { NotNumberStringValidator } from '../../../config/custom-class-validators/not-number-string.validator';
import { MachinaryTypeRules } from 'src/config/rules/machinary-type.rules';
import { CreateMachinaryTypeInput } from './create-machinary-type.input';
import { GeneralMessages } from 'src/config/util/messages/general.messages';

@InputType()
export class UpdateMachinaryTypeInput extends PartialType(
  CreateMachinaryTypeInput,
) {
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
  @MaxLength(MachinaryTypeRules.nameLength)
  @Validate(NotNumberStringValidator)
  name?: string;
}
