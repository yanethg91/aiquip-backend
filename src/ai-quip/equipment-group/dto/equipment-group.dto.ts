import { AutoMap } from '@automapper/classes';
import { ObjectType, Field } from '@nestjs/graphql';
import { GeneralMessages } from 'src/config/util/messages/general.messages';
import { EquipmentTypeDto } from '../../equipment-type/dto/equipment-type.dto';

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
