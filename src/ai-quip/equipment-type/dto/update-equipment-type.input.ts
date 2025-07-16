import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsUUID, MaxLength, Validate } from 'class-validator';
import { EquipmentGroup } from '../../../ai-quip/equipment-group/entities/equipment-group.entity';
import {
  NotNumberStringValidator,
  StringToNumberValidator,
} from '@ai-package/nest-common';
import { EquipmentTypeRules } from '../../../config/rules/equipment-type.rules';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { CreateEquipmentTypeInput } from './create-equipment-type.input';
import { Field, InputType, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateEquipmentTypeInput extends PartialType(
  CreateEquipmentTypeInput,
) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('EquipmentTypeTest id'),
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  id: string;

  @Field({
    description: 'Nombre completo del tipo de equipo.',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(EquipmentTypeRules.nameLength)
  @Field(() => String)
  name?: string;

  @Field({
    description: 'Iniciales del tipo de equipo.',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(EquipmentTypeRules.initialsLength)
  @Validate(NotNumberStringValidator)
  initials?: string;

  @Field({
    description: 'Código del tipo de equipo.',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(EquipmentTypeRules.codeLength)
  @Validate(StringToNumberValidator)
  code?: string;

  @Field({
    description: EquipmentTypeRules.selectedToBalanceDescription,
    nullable: true,
  })
  @AutoMap()
  selectedToBalance?: boolean;

  @Field(() => String, {
    description: 'EquipmentGroup',
    nullable: true,
  })
  @AutoMap()
  @IsUUID()
  equipmentGroup?: EquipmentGroup;
}
