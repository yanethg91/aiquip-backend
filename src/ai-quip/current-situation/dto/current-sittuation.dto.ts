import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { CurrentSituationRules } from 'src/config/rules/current-situation.rules';
import { GeneralMessages } from 'src/config/util/messages/general.messages';

@ObjectType()
export class CurrentSituationDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('CurrentSituation id'),
  })
  @AutoMap()
  id: string;

  @Field({
    description: 'Nombre completo de la situación.',
    nullable: CurrentSituationRules.nameNull,
  })
  @AutoMap()
  name: string;

  @Field({
    description: 'Siglas de la situación.',
    nullable: CurrentSituationRules.initialsNull,
  })
  @AutoMap()
  initials: string;
}
