import { Field } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';

export class TechLowTypeDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('WorkflowStatus id'),
  })
  @AutoMap()
  id: string;

  @Field({ description: 'Nombre completo del tipo de baja técnica' })
  @AutoMap()
  name: string;
}
