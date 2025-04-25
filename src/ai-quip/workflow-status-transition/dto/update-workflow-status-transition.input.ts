import { CreateWorkflowStatusTransitionInput } from './create-workflow-status-transition.input';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateWorkflowStatusTransitionInput extends PartialType(
  CreateWorkflowStatusTransitionInput,
) {
  @Field(() => Int)
  id: string;

  @Field(() => Boolean, { description: 'Traslado a otro OSDE', nullable: true })
  transfAnotherOsde: boolean;

  @Field(() => Boolean, {
    description: 'Traslado a empresa del mismo OSDE',
    nullable: true,
  })
  transfStructureSameOsde: boolean;

  @Field(() => Boolean, {
    description: 'Traslado a UEB de la misma empresa',
    nullable: true,
  })
  transfUebSameStructure: boolean;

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
}
