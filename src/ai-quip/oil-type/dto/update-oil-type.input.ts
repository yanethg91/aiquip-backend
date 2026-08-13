import { Field, InputType, PartialType } from '@nestjs/graphql';
import { CreateOilTypeInput } from './create-oil-type.input';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsUUID } from 'class-validator';

@InputType()
export class UpdateOilTypeInput extends PartialType(CreateOilTypeInput) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('OilType id'),
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  id: string;
}
