import { CreateLegalPersonRegistryInput } from './create-legal-person-registry.input';
import { Field, InputType, PartialType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { GeneralMessages } from '../../../config/util/messages/general.messages';

@InputType()
export class UpdateLegalPersonRegistryInput extends PartialType(
  CreateLegalPersonRegistryInput,
) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('LegalPersonRegistry id'),
  })
  @AutoMap()
  id: string;

  @Field({
    description: 'Iniciales de cada registro. Ej. REEUP, REUCO, REEANE, etc.',
    nullable: true,
  })
  @AutoMap()
  initials?: string;

  @Field({
    description: 'Nombre completo del registro público.',
    nullable: true,
  })
  @AutoMap()
  name?: string;
}
