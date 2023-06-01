import { AutoMap } from '@automapper/classes';
import { InputType, Field, PartialType } from '@nestjs/graphql';
import { IsNotEmpty, IsUUID, MaxLength, Validate } from 'class-validator';
import { GeneralMessages } from 'src/config/util/messages/general.messages';
import { CreateCurrentSituationInput } from './create-current-situation.input';
import { NotNumberStringValidator } from 'src/config/custom-class-validators/not-number-string.validator';
import { CurrentSituationRules } from 'src/config/rules/current-situation.rules';

@InputType()
export class UpdateCurrentSituationInput extends PartialType(
  CreateCurrentSituationInput,
) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('CurrentSituation id'),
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
