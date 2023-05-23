import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from 'src/config/util/messages/general.messages';

@ObjectType()
export class PersonPositionDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('PersonPosition id'),
  })
  @AutoMap()
  id: string;

  @Field({ description: 'Nombre completo de la persona.' })
  @AutoMap()
  name: string;

  @Field({
    description: 'Cargo que ocupa la persona.',
    nullable: true,
  })
  @AutoMap()
  position?: string;
}
