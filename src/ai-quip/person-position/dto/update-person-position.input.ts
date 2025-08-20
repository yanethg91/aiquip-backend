import { CreatePersonPositionInput } from './create-person-position.input';
import { Field, InputType, PartialType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import {
  IsNotEmpty,
  IsString,
  IsUUID,
  MaxLength,
  Validate,
} from 'class-validator';
import { NotNumberStringValidator } from '@ai-package/nest-common';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { PersonPositionRules } from '../../../config/rules/person-position.rules';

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

  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @Field({
    description: 'Entidad del usuario logueado en el front.',
    nullable: true,
  })
  legalPersonId: string;
}
