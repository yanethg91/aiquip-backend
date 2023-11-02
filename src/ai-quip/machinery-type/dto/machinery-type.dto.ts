import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';

@ObjectType()
export class MachineryTypeDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('MachinaryType id'),
  })
  @AutoMap()
  id: string;

  @Field({
    description: 'Nombre completo del tipo de maquinaria',
  })
  @AutoMap()
  name: string;

  @Field({
    description: 'Codigo del tipo de maquinaria',
  })
  @AutoMap()
  code: string;
}
