import { AutoMap } from '@automapper/classes';
import { Field, InputType, PartialType } from '@nestjs/graphql';
import { IsNotEmpty, IsUUID, MaxLength, Validate } from 'class-validator';
import { CreateCurrentSituationInput } from './create-current-situation.input';
import { NotNumberStringValidator } from '@ai-package/nest-common';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { CurrentSituationRules } from '../../../config/rules/current-situation.rules';

@InputType()
export class UpdateCurrentSituationInput extends PartialType(
  CreateCurrentSituationInput,
) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('CurrentSituationEntity id'),
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  id: string;

  @Field({ description: 'Nombre completo de la situación.', nullable: true })
  @AutoMap()
  @MaxLength(CurrentSituationRules.nameLength)
  @Validate(NotNumberStringValidator)
  name?: string;

  @Field({ description: 'Siglas de la situación.', nullable: true })
  @AutoMap()
  @MaxLength(CurrentSituationRules.initialsLength)
  @Validate(NotNumberStringValidator)
  initials?: string;
}
