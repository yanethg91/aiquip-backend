import { Field, InputType, PartialType } from '@nestjs/graphql';
import { CreateInvEquipmentInput } from './create-inv-equipment.input';

@InputType()
export class UpdateInvEquipmentInput extends PartialType(
  CreateInvEquipmentInput,
) {
  @Field()
  id: string;
}
