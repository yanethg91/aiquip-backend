import { InputType, Field } from '@nestjs/graphql';
import { StringToNumberValidator } from '../../../config/custom-class-validators/string-to-number.validator';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, MaxLength, IsString, Validate } from 'class-validator';
import { NotNumberStringValidator } from 'src/config/custom-class-validators/not-number-string.validator';
import { EquipmentGroupRules } from 'src/config/rules/equipment-group.rules';

@InputType()
export class CreateEquipmentGroupInput {
  @Field({
    description: 'Código correspondiente al grupo de equipos.',
    nullable: EquipmentGroupRules.codeNull,
  })
  @AutoMap()
  @IsNotEmpty()
  @MaxLength(EquipmentGroupRules.codeLength)
  @IsString()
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
