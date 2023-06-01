import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsUUID, MaxLength, Validate } from 'class-validator';
import { EquipmentGroup } from 'src/ai-quip/equipment-group/entities/equipment-group.entity';
import { NotNumberStringValidator } from 'src/config/custom-class-validators/not-number-string.validator';
import { StringToNumberValidator } from 'src/config/custom-class-validators/string-to-number.validator';
import { EquipmentTypeRules } from 'src/config/rules/equipment-type.rules';
import { GeneralMessages } from 'src/config/util/messages/general.messages';
import { CreateEquipmentTypeInput } from './create-equipment-type.input';
import { InputType, Field, PartialType } from '@nestjs/graphql';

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
  @Validate(NotNumberStringValidator)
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

  @Field(() => String, {
    description: 'EquipmentGroup',
    nullable: true,
  })
  @AutoMap()
  @IsUUID()
  equipmentGroup?: EquipmentGroup;
}
