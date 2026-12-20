import { Field, InputType, PartialType } from '@nestjs/graphql';
import { CreateInvOperatorAssignmentInput } from './create-inv-operator-assignment.input';

@InputType()
export class UpdateInvOperatorAssignmentInput extends PartialType(
  CreateInvOperatorAssignmentInput,
) {
  @Field()
  id: string;
}
