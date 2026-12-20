import { Field, InputType, PartialType } from '@nestjs/graphql';
import { CreateInvComponentInput } from './create-inv-component.input';

@InputType()
export class UpdateInvComponentInput extends PartialType(
  CreateInvComponentInput,
) {
  @Field() id: string;
}
