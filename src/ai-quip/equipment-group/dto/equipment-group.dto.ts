import { AutoMap } from '@automapper/classes';
import { ObjectType, Field } from '@nestjs/graphql';

@ObjectType()
export class EquipmentGroupDto {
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
}
