import { AutoMap } from '@automapper/classes';
import { InputType, Field, PartialType } from '@nestjs/graphql';
import { IsNotEmpty } from 'class-validator';
import { GeneralMessages } from 'src/config/util/messages/general.messages';
import { CreateCurrentSituationInput } from './create-current-situation.input';

@InputType()
export class UpdateCurrentSituationInput extends PartialType(
  CreateCurrentSituationInput,
) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('CurrentSituation id'),
  })
  @AutoMap()
  @IsNotEmpty()
  id: string;

  @Field({ description: 'Nombre completo de la situación.', nullable: true })
  @AutoMap()
  name?: string;

  @Field({ description: 'Siglas de la situación.', nullable: true })
  @AutoMap()
  initials?: string;
}
