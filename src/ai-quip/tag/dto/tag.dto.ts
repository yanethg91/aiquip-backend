import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';

@ObjectType()
export class TagDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('Tag id'),
  })
  @AutoMap()
  id: string;

  @Field(() => String, {
    description: GeneralMessages.fieldDescription('Tag name'),
  })
  @AutoMap()
  name: string;
}
