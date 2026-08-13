import { Field, InputType, PartialType } from '@nestjs/graphql';
import { CreateCoefficientInput } from './create-coefficient.input';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsUUID } from 'class-validator';

@InputType()
export class UpdateCoefficientInput extends PartialType(
  CreateCoefficientInput,
) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('Coefficient id'),
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  id: string;
}
