import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';

@ObjectType()
export class LegalPersonRegistryDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('LegalPersonRegistry id'),
  })
  @AutoMap()
  id: string;

  @Field({
    description: 'Iniciales de cada registro. Ej. REEUP, REUCO, REEANE, etc.',
  })
  @AutoMap()
  initials: string;

  @Field({ description: 'Nombre completo del registro público.' })
  @AutoMap()
  name: string;
}
