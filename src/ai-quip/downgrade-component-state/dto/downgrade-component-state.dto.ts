import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';

@ObjectType()
export class DowngradeComponentStateDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription(
      'DowngradeComponentStateTest id',
    ),
  })
  @AutoMap()
  id: string;

  @Field({
    description: 'Nombre completo del estado del componente de baja.',
  })
  @AutoMap()
  name: string;
}
