import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsUUID, MaxLength, Validate } from 'class-validator';
import {
  NotNumberStringValidator,
  StringToNumberValidator,
} from '@ai-package/nest-common';
import { CreateEquipmentGroupInput } from './create-equipment-group.input';
import { Field, InputType, PartialType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { EquipmentGroupRules } from '../../../config/rules/equipment-group.rules';

@InputType()
export class UpdateEquipmentGroupInput extends PartialType(
  CreateEquipmentGroupInput,
) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('EquipmentGroup id'),
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  id: string;

  @Field({
    description: 'Código correspondiente al grupo de equipos.',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(EquipmentGroupRules.codeLength)
  @Validate(StringToNumberValidator)
  code?: string;

  @Field({
    description: 'Nombre del grupo de equipos.',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(EquipmentGroupRules.nameLength)
  @Validate(NotNumberStringValidator)
  name?: string;

  @Field({
    description: 'Siglas del grupo de equipos.',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(EquipmentGroupRules.initialsLength)
  @Validate(NotNumberStringValidator)
  initials?: string;
}
