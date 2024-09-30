import { Field, InputType } from '@nestjs/graphql';
import {
  NotNumberStringValidator,
  StringToNumberValidator,
} from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsString, MaxLength, Validate } from 'class-validator';
import { EquipmentGroupRules } from '../../../config/rules/equipment-group.rules';

@InputType()
export class CreateEquipmentGroupInput {
  @Field({
    description: 'Código correspondiente al grupo de equipos.',
    nullable: EquipmentGroupRules.codeNull,
  })
  @AutoMap()
  @IsNotEmpty()
  @MaxLength(EquipmentGroupRules.codeLength)
  @Validate(StringToNumberValidator)
  code: string;

  @Field({
    description: 'Nombre del grupo de equipos.',
    nullable: EquipmentGroupRules.nameNull,
  })
  @AutoMap()
  @IsNotEmpty()
  @MaxLength(EquipmentGroupRules.nameLength)
  @IsString()
  @Validate(NotNumberStringValidator)
  name: string;

  @Field({
    description: 'Siglas del grupo de equipos.',
    nullable: EquipmentGroupRules.initialsNull,
  })
  @AutoMap()
  @MaxLength(EquipmentGroupRules.initialsLength)
  @IsNotEmpty()
  @IsString()
  @Validate(NotNumberStringValidator)
  initials: string;
}
