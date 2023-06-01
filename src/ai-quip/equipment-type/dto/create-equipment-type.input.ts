import { AutoMap } from '@automapper/classes';
import { InputType, Field } from '@nestjs/graphql';
import { EquipmentGroup } from 'src/ai-quip/equipment-group/entities/equipment-group.entity';
import { EquipmentTypeRules } from 'src/config/rules/equipment-type.rules';
import { StringToNumberValidator } from '../../../config/custom-class-validators/string-to-number.validator';
import { MaxLength, IsNotEmpty, IsString, Validate } from 'class-validator';
import { NotNumberStringValidator } from 'src/config/custom-class-validators/not-number-string.validator';
import { EquipmentGroupDto } from '../../equipment-group/dto/equipment-group.dto';

@InputType()
export class CreateEquipmentTypeInput {
  @Field({
    description: 'Nombre completo del tipo de equipo.',
    nullable: EquipmentTypeRules.nameNull,
  })
  @AutoMap()
  @MaxLength(EquipmentTypeRules.nameLength)
  @IsNotEmpty()
  @IsString()
  @Validate(NotNumberStringValidator)
  name: string;

  @Field({
    description: 'Iniciales del tipo de equipo.',
    nullable: EquipmentTypeRules.initialsNull,
  })
  @AutoMap()
  @MaxLength(EquipmentTypeRules.initialsLength)
  @IsNotEmpty()
  @IsString()
  @Validate(NotNumberStringValidator)
  initials: string;

  @Field({
    description: 'Código del tipo de equipo.',
    nullable: EquipmentTypeRules.codeNull,
  })
  @AutoMap()
  @MaxLength(EquipmentTypeRules.codeLength)
  @IsNotEmpty()
  @IsString()
  @Validate(StringToNumberValidator)
  code: string;

  @Field(() => String, {
    description: 'EquipmentGroup',
    nullable: EquipmentTypeRules.equipmentgroupNull,
  })
  @AutoMap()
  equipmentGroup: EquipmentGroup;
}
