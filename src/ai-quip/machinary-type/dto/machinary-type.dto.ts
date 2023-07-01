import { Field, ObjectType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { GeneralMessages } from 'src/config/util/messages/general.messages';

@ObjectType()
export class MachinaryTypeDto {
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
}
