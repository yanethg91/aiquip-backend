import { Field, InputType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsString, Validate } from '@nestjs/class-validator';
import { NotNumberStringValidator } from '../../../config/custom-class-validators/not-number-string.validator';

@InputType()
export class CreateTagDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('Tag name'),
  })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @Validate(NotNumberStringValidator)
  name: string;
}
