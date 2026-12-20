import { Field, InputType, PartialType } from '@nestjs/graphql';
import { CreateInvTransferInput } from './create-inv-transfer.input';

@InputType()
export class UpdateInvTransferInput extends PartialType(
  CreateInvTransferInput,
) {
  @Field()
  id: string;
}
