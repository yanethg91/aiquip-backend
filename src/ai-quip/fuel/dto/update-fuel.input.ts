import { Field, InputType, PartialType } from '@nestjs/graphql';
import { CreateFuelInput } from './create-fuel.input';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsUUID, IsOptional } from 'class-validator';

@InputType()
export class UpdateFuelInput extends PartialType(CreateFuelInput) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('Fuel id'),
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  id: string;

  @Field(() => String, {
    description: 'ID del tipo de combustible',
    nullable: true,
  })
  @AutoMap()
  @IsOptional()
  @IsUUID()
  fuelTypeId?: string;
}
