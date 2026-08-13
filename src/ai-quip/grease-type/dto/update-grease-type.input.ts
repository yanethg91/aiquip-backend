import { Field, InputType, PartialType } from '@nestjs/graphql';
import { CreateGreaseTypeInput } from './create-grease-type.input';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsUUID } from 'class-validator';

@InputType()
export class UpdateGreaseTypeInput extends PartialType(CreateGreaseTypeInput) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('GreaseType id'),
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  id: string;
}
