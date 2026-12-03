import { Field, InputType, PartialType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';
import { CreateEquipmentHourlyCostProfileInput } from './create-equipment-hourly-cost-profile.input';

@InputType()
export class UpdateEquipmentHourlyCostProfileInput extends PartialType(CreateEquipmentHourlyCostProfileInput) {
  @Field(() => String, { description: 'ID del perfil', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  id: string;
}
