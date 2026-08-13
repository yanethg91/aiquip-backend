import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';

@ObjectType()
export class GreaseTypeDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('GreaseType id'),
  })
  @AutoMap()
  id: string;

  @Field({ description: 'Nombre' })
  @AutoMap()
  name: string;

  @Field({ description: 'Descripción', nullable: true })
  @AutoMap()
  description: string;
}
