import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { EquipmentGroupDto } from '../../equipment-group/dto/equipment-group.dto';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { EquipmentTypeRules } from '../../../config/rules/equipment-type.rules';

@ObjectType()
export class EquipmentTypeDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('EquipmentTypeTest id'),
  })
  @AutoMap()
  id: string;

  @Field({
    description: 'Nombre completo del tipo de equipo.',
  })
  @AutoMap()
  @Field(() => String)
  name: string;

  @Field({
    description: 'Iniciales del tipo de equipo.',
  })
  @AutoMap()
  initials: string;

  @Field({
    description: 'Código del tipo de equipo.',
  })
  @AutoMap()
  code: string;

  @Field({
    description: EquipmentTypeRules.selectedToBalanceDescription,
  })
  @AutoMap()
  selectedToBalance: boolean;

  @Field(() => EquipmentGroupDto, {
    description: 'EquipmentGroup',
    nullable: true,
  })
  @AutoMap()
  equipmentGroup?: EquipmentGroupDto;
}
