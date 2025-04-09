import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';

@ObjectType()
export class WorkflowStatusDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('WorkflowStatus id'),
  })
  @AutoMap()
  id: string;

  @Field({ description: 'Nombre completo del estado de flujo de trabajo' })
  @AutoMap()
  name: string;
}
