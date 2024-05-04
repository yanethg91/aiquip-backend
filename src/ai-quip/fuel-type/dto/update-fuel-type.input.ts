import { Field, InputType, PartialType } from '@nestjs/graphql';
import { CreateFuelTypeInput } from './create-fuel-type.input';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsUUID, MaxLength } from 'class-validator';

@InputType()
export class UpdateFuelTypeInput extends PartialType(CreateFuelTypeInput) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('FuelType id'),
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  id: string;

  @Field({
    description: 'Nombre',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(100)
  name?: string;
}
