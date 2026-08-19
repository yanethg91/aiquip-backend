import { Field, InputType, PartialType } from '@nestjs/graphql';
import { CreateOilConsumptionTableInput } from './create-oil-consumption-table.input';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsOptional, IsUUID, IsString, MaxLength } from 'class-validator';

@InputType()
export class UpdateOilConsumptionTableInput extends PartialType(CreateOilConsumptionTableInput) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('OilConsumptionTable id'),
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  id: string;
}
