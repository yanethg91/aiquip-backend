import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';

@ObjectType()
export class LegalPersonTypeDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('LegalPersonType id'),
  })
  @AutoMap()
  id: string;

  @Field({ description: 'Código único.' })
  @AutoMap()
  code: string;

  @Field({ description: 'Tipo de estructura organizativa. [OACE, OSDE, ect].' })
  @AutoMap()
  initials: string;

  @Field({
    description: 'Nombre completo del tipo de estructura organizativa.',
  })
  @AutoMap()
  name: string;
}
