import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from 'src/config/util/messages/general.messages';

@ObjectType()
export class EngineTypeDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('EngineType id'),
  })
  @AutoMap()
  id: string;

  @Field({ description: 'Nombre completo del motor.', nullable: true })
  @AutoMap()
  name?: string;

  @Field({ description: 'Iniciales del motor.', nullable: true })
  @AutoMap()
  initials?: string;
}
