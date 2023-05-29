import { AutoMap } from '@automapper/classes';
import { ObjectType, Field } from '@nestjs/graphql';
import { EquipmentType } from 'src/ai-quip/equipment-type/entities/equipment-type.entity';
import { GeneralMessages } from 'src/config/util/messages/general.messages';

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

  @Field(() => [EquipmentType], {
    description: 'tipos de equipo',
    nullable: true,
  })
  @AutoMap()
  equipmenttypes?: EquipmentType[];
}
