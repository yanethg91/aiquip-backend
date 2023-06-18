import { AutoMap } from '@automapper/classes';
import { ObjectType, Field } from '@nestjs/graphql';
import { GeneralMessages } from 'src/config/util/messages/general.messages';

@ObjectType()
export class DowngradeComponentDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('EquipmentTypeTest id'),
  })
  @AutoMap()
  id: string;

  @Field({
    description: 'Nombre completo del equipo de baja.',
  })
  @AutoMap()
  name: string;

  @Field({
    description: 'Descripcion del equipo de baja.',
  })
  @AutoMap()
  descript: string;
}
