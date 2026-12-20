import { Field, InputType, PartialType } from '@nestjs/graphql';
import { CreateInvDecommissioningDocumentInput } from './create-inv-decommissioning-document.input';

@InputType()
export class UpdateInvDecommissioningDocumentInput extends PartialType(
  CreateInvDecommissioningDocumentInput,
) {
  @Field() id: string;
}
