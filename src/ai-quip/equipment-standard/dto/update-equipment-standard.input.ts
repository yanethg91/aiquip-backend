import { AutoMap } from '@automapper/classes';
import { CreateEquipmentStandardInput } from './create-equipment-standard.input';
import { InputType, Field, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateEquipmentStandardInput extends PartialType(
  CreateEquipmentStandardInput,
) {
  @Field(() => String, { description: 'Id', nullable: true })
  @AutoMap()
  id: string;
}
