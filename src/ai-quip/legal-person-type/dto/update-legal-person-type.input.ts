import { AutoMap } from '@automapper/classes';
import { CreateLegalPersonTypeInput } from './create-legal-person-type.input';
import { Field, InputType, PartialType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';

@InputType()
export class UpdateLegalPersonTypeInput extends PartialType(
  CreateLegalPersonTypeInput,
) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('LegalPerson id'),
  })
  @AutoMap()
  id: string;

  @Field({ description: 'Código único.', nullable: true })
  @AutoMap()
  code?: string;

  @Field({
    description: 'Tipo de estructura organizativa. [OACE, OSDE, ect].',
    nullable: true,
  })
  @AutoMap()
  initials?: string;

  @Field({
    description: 'Nombre completo del tipo de estructura organizativa.',
    nullable: true,
  })
  @AutoMap()
  name?: string;
}
