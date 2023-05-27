import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, Validate } from 'class-validator';
import { NotNumberStringValidator } from 'src/config/custom-class-validators/not-number-string.validator';
import { StringToNumberValidator } from 'src/config/custom-class-validators/string-to-number.validator';
import { GeneralMessages } from 'src/config/util/messages/general.messages';
import { CreateEquipmentGroupInput } from './create-equipment-group.input';
import { InputType, Field, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateEquipmentGroupInput extends PartialType(
  CreateEquipmentGroupInput,
) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('EquipmentGroup id'),
  })
  @AutoMap()
  @IsNotEmpty()
  id: string;

  @Field({
    description: 'Código correspondiente al grupo de equipos.',
    nullable: true,
  })
  @AutoMap()
  @Validate(StringToNumberValidator)
  code?: string;

  @Field({
    description: 'Nombre del grupo de equipos.',
    nullable: true,
  })
  @AutoMap()
  @Validate(NotNumberStringValidator)
  name?: string;

  @Field({
    description: 'Siglas del grupo de equipos.',
    nullable: true,
  })
  @AutoMap()
  @Validate(NotNumberStringValidator)
  initials?: string;
}
