import { AutoMap } from '@automapper/classes';
import { InputType, Field, PartialType } from '@nestjs/graphql';
import { IsNotEmpty, Validate } from 'class-validator';
import { GeneralMessages } from 'src/config/util/messages/general.messages';
import { CreateCurrentSituationInput } from './create-current-situation.input';
import { NotNumberStringValidator } from 'src/config/custom-class-validators/not-number-string.validator';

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
  @Validate(NotNumberStringValidator)
  name?: string;

  @Field({ description: 'Siglas de la situación.', nullable: true })
  @AutoMap()
  @Validate(NotNumberStringValidator)
  initials?: string;
}
