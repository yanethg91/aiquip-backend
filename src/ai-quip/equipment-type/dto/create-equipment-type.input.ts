import { AutoMap } from '@automapper/classes';
import { Field, InputType } from '@nestjs/graphql';
import { EquipmentGroup } from '../../../ai-quip/equipment-group/entities/equipment-group.entity';
import { EquipmentTypeRules } from '../../../config/rules/equipment-type.rules';
import {
  NotNumberStringValidator,
  StringToNumberValidator,
} from '@ai-package/nest-common';
import { IsNotEmpty, IsString, MaxLength, Validate } from 'class-validator';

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
  @Field(() => String)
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

  @Field({
    description: EquipmentTypeRules.selectedToBalanceDescription,
    nullable: EquipmentTypeRules.selectedToBalanceNull,
  })
  @AutoMap()
  selectedToBalance: boolean;

  @Field(() => String, {
    description: 'EquipmentGroup',
    nullable: EquipmentTypeRules.equipmentgroupNull,
  })
  @AutoMap()
  equipmentGroup: EquipmentGroup;
}
