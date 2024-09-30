import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';

@ObjectType()
export class TechnicalStateDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('TechnicalStates id'),
  })
  @AutoMap()
  id: string;

  @Field({ description: 'Nombre completo del estado técnico' })
  @AutoMap()
  name: string;

  @Field({
    description: 'Siglas del estado técnico.',
  })
  @AutoMap()
  initials: string;
}
