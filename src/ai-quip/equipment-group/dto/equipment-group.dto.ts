import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { EquipmentTypeDto } from '../../equipment-type/dto/equipment-type.dto';
import { GeneralMessages } from '../../../config/util/messages/general.messages';

@ObjectType()
export class EquipmentGroupDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('EquipmentGroup id'),
  })
  @AutoMap()
  id: string;

  @Field({
    description: 'Código correspondiente grupo de equipos.',
  })
  @AutoMap()
  code: string;

  @Field({
    description: 'Nombre  del grupo de equipos.',
  })
  @AutoMap()
  name: string;

  @Field({
    description: 'Siglas  del grupo de equipos.',
  })
  @AutoMap()
  initials: string;

  @Field(() => [EquipmentTypeDto], {
    description: 'tipos de equipo',
    nullable: true,
  })
  @AutoMap()
  equipmentTypes?: EquipmentTypeDto[];
}
