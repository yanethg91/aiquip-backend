import { Field, InputType, PartialType } from '@nestjs/graphql';
import { CreateInvDecommissioningTransferRequestInput } from './create-inv-decommissioning-transfer-request.input';

@InputType()
export class UpdateInvDecommissioningTransferRequestInput extends PartialType(
  CreateInvDecommissioningTransferRequestInput,
) {
  @Field() id: string;
}
