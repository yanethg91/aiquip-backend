import { ObjectType, Field } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, ManyToMany, ManyToOne } from 'typeorm';
import { WorkflowStatus } from '../../workflow-status/entities/workflow-status.entity';
import { TechLowType } from '../../tech-low-type/entities/tech-low-type.entity';
import { JoinTable } from 'typeorm';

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

  @ManyToMany(
    () => TechLowType,
    (tech: TechLowType) => tech.workflowStatusTransitions,
  )
  @JoinTable({
    name: 'workflow-status-transitions_tech-low-types',
    joinColumn: {
      name: 'workflow_status_transitions_id',
      referencedColumnName: 'id',
    },
    inverseJoinColumn: {
      name: 'tech_low_type_id',
      referencedColumnName: 'id',
    },
  })
  @Field(() => [TechLowType], { nullable: true })
  techLowTypes?: TechLowType[];
}
