import { Field, InputType, PartialType } from '@nestjs/graphql';
import { CreateBalanceModel1Input } from './create-balance-model1.input';

@InputType()
export class UpdateBalanceModel1Input extends PartialType(
  CreateBalanceModel1Input,
) {
  @Field()
  id: string;
}
