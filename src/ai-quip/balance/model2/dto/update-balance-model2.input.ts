import { Field, InputType, PartialType } from '@nestjs/graphql';
import { CreateBalanceModel2Input } from './create-balance-model2.input';

@InputType()
export class UpdateBalanceModel2Input extends PartialType(
  CreateBalanceModel2Input,
) {
  @Field()
  id: string;
}
