import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class CreateWorkflowStatusTransitionInput {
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
