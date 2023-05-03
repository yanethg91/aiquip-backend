import { Field, InputType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';

@InputType()
export class CreateTagDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('Tag name'),
  })
  @AutoMap()
  name: string;
}
