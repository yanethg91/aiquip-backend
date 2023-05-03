import { PartialType } from '@nestjs/mapped-types';
import { CreateTagDto } from './create-tag.dto';
import { Field, InputType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';

@InputType()
export class UpdateTagDto extends PartialType(CreateTagDto) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('Tag id'),
  })
  @AutoMap()
  id: number;

  @Field(() => String, {
    description: GeneralMessages.fieldDescription('Tag name'),
  })
  @AutoMap()
  name?: string;
}
