import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';

@ObjectType()
export class DowngradeComponentDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('DowngradeComponentTest id'),
  })
  @AutoMap()
  id: string;

  @Field({
    description: 'Nombre completo del componente de baja.',
  })
  @AutoMap()
  name: string;

  @Field({
    description: 'Descripcion del componente de baja.',
  })
  @AutoMap()
  description: string;
}
