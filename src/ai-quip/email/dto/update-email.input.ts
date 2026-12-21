import { CreateEmailInput } from './create-email.input';
import { Field, ID, InputType, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateEmailInput extends PartialType(CreateEmailInput) {
  @Field(() => Int)
  id: string;
}
