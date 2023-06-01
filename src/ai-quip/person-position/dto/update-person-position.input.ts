import { GeneralMessages } from 'src/config/util/messages/general.messages';
import { CreatePersonPositionInput } from './create-person-position.input';
import { InputType, Field, PartialType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsUUID, MaxLength, Validate } from 'class-validator';
import { NotNumberStringValidator } from 'src/config/custom-class-validators/not-number-string.validator';
import { PersonPositionRules } from 'src/config/rules/person-position.rules';

@InputType()
export class UpdatePersonPositionInput extends PartialType(
  CreatePersonPositionInput,
) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('PersonPosition id'),
  })
  @AutoMap()
  @IsUUID()
  @IsNotEmpty()
  id: string;

  @Field({ description: 'Nombre completo de la persona.', nullable: true })
  @AutoMap()
  @MaxLength(PersonPositionRules.nameLength)
  @Validate(NotNumberStringValidator)
  name?: string;

  @Field({
    description: 'Cargo que ocupa la persona.',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(PersonPositionRules.positionLength)
  @Validate(NotNumberStringValidator)
  position?: string;
}
