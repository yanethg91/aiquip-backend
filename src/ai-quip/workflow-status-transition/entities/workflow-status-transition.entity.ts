import { ObjectType, Field } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, ManyToOne } from 'typeorm';
import { WorkflowStatus } from '../../workflow-status/entities/workflow-status.entity';

@ObjectType()
@Entity({ name: 'workflow-status-transition' })
export class WorkflowStatusTransition extends CBaseEntity {
  @Column({ type: 'boolean', nullable: true })
  @Field(() => Boolean, { description: 'Baja técnica', nullable: true })
  techDischarge: boolean;

  @Column({ type: 'boolean', nullable: true })
  @Field(() => Boolean, {
    description: 'Traslado a empresa externa',
    nullable: true,
  })
  transfExtStructure: boolean;

  @Column({ type: 'boolean', nullable: true })
  @Field(() => Boolean, { description: 'Traslado a otro OSDE', nullable: true })
  transfAnotherOsde: boolean;

  @Column({ type: 'boolean', nullable: true })
  @Field(() => Boolean, {
    description: 'Traslado a empresa del mismo OSDE',
    nullable: true,
  })
  transfStructureSameOsde: boolean;

  @Column({ type: 'boolean', nullable: true })
  @Field(() => Boolean, {
    description: 'Traslado a UEB de la misma empresa',
    nullable: true,
  })
  transfUebSameStructure: boolean;

  @ManyToOne(
    () => WorkflowStatus,
    (wfs: WorkflowStatus) => wfs.initialWorkflowStatusTransitions,
    { onDelete: 'CASCADE' },
  )
  @Field(() => WorkflowStatus, {
    description: 'Estado de flujo de trabajo inicial',
  })
  initialWorkflowStatus: WorkflowStatus;

  @ManyToOne(
    () => WorkflowStatus,
    (wfs: WorkflowStatus) => wfs.finalWorkflowStatusTransitions,
    { onDelete: 'CASCADE' },
  )
  @Field(() => WorkflowStatus, {
    description: 'Estado de flujo de trabajo final',
  })
  finalWorkflowStatus: WorkflowStatus;
}
