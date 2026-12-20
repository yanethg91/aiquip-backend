import { Field, InputType, PartialType } from '@nestjs/graphql';
import { CreateInvDecommissioningRequestInput } from './create-inv-decommissioning-request.input';

@InputType()
export class UpdateInvDecommissioningRequestInput extends PartialType(
  CreateInvDecommissioningRequestInput,
) {
  @Field() id: string;
}
