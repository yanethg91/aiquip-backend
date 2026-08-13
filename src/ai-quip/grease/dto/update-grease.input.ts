import { Field, InputType, PartialType } from '@nestjs/graphql';
import { CreateGreaseInput } from './create-grease.input';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';
import {
  IsNotEmpty,
  IsUUID,
  MaxLength,
  IsOptional,
  IsString,
} from 'class-validator';

@InputType()
export class UpdateGreaseInput extends PartialType(CreateGreaseInput) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('Grease id'),
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  id: string;

  @Field({ description: 'Nombre de la grasa', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsString()
  @MaxLength(150)
  name?: string;

  @Field(() => String, { description: 'ID del tipo de grasa', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsUUID()
  greaseTypeId?: string;
}
