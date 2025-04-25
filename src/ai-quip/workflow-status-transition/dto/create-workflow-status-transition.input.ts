import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class CreateWorkflowStatusTransitionInput {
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
