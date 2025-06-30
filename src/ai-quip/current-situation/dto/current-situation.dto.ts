import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';

@ObjectType()
export class CurrentSituationDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('CurrentSituationEntity id'),
  })
  @AutoMap()
  id: string;

  @Field({
    description: 'Nombre completo de la situación.',
  })
  @AutoMap()
  name: string;

  @Field({
    description: 'Siglas de la situación.',
  })
  @AutoMap()
  initials: string;
}
