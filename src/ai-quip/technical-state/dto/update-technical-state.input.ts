import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsUUID, MaxLength, Validate } from 'class-validator';
import { GeneralMessages } from 'src/config/util/messages/general.messages';
import { CreateTechnicalStateInput } from './create-technical-state.input';
import { InputType, Field, PartialType } from '@nestjs/graphql';
import { NotNumberStringValidator } from 'src/config/custom-class-validators/not-number-string.validator';
import { TechnicalStateRules } from 'src/config/rules/technical-state.rules';

@InputType()
export class UpdateTechnicalStateInput extends PartialType(
  CreateTechnicalStateInput,
) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('TechnicalState id'),
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  id: string;

  @Field({
    description: 'Nombre completo del estado técnico',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(TechnicalStateRules.nameLength)
  @Validate(NotNumberStringValidator)
  name: string;

  @Field({
    description: 'Siglas del estado técnico.',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(TechnicalStateRules.initialsLength)
  @Validate(NotNumberStringValidator)
  initials: string;
}
