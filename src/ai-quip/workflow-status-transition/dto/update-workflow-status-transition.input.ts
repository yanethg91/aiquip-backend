import { CreateWorkflowStatusTransitionInput } from './create-workflow-status-transition.input';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateWorkflowStatusTransitionInput extends PartialType(
  CreateWorkflowStatusTransitionInput,
) {
  @Field(() => String)
  id: string;

  @Field(() => String, {
    description: 'Estado de flujo de trabajo inicial',
  })
  initialWorkflowStatusId: string;

  @Field(() => String, {
    description: 'Estado de flujo de trabajo final',
  })
  finalWorkflowStatusId: string;

  @Field(() => [String], { nullable: true })
  techLowTypeIds?: string[];

  @Field(() => [String], { nullable: true })
  legalPersonIds?: string[];
}
