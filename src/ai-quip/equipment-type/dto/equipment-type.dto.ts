import { AutoMap } from '@automapper/classes';
import { ObjectType, Field } from '@nestjs/graphql';
import { GeneralMessages } from 'src/config/util/messages/general.messages';
import { EquipmentGroup } from 'src/ai-quip/equipment-group/entities/equipment-group.entity';
import { EquipmentGroupDto } from '../../equipment-group/dto/equipment-group.dto';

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

  @Field(() => EquipmentGroupDto, {
    description: 'EquipmentGroup',
    nullable: true,
  })
  @AutoMap()
  equipmentGroup?: EquipmentGroupDto;
}
