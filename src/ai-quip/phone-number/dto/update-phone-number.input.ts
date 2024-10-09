import { CreatePhoneNumberInput } from './create-phone-number.input';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdatePhoneNumberInput extends PartialType(
  CreatePhoneNumberInput,
) {
  @Field(() => Int)
  id: number;
}
