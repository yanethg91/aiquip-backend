import { Field, InputType, PartialType } from '@nestjs/graphql';
import { CreateInvDepreciationInput } from './create-inv-depreciation.input';

@InputType()
export class UpdateInvDepreciationInput extends PartialType(
  CreateInvDepreciationInput,
) {
  @Field()
  id: string;
}
