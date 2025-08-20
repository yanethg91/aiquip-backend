import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';

@ObjectType()
export class LegalPersonPersonPositionDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('PersonPosition id'),
  })
  @AutoMap()
  id: string;

  @Field({
    description: 'Nombre completo de la persona.',
  })
  @AutoMap()
  name: string;
}
