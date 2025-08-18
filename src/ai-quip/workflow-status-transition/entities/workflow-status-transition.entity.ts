import { ObjectType, Field } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Entity, ManyToMany, ManyToOne } from 'typeorm';
import { WorkflowStatus } from '../../workflow-status/entities/workflow-status.entity';
import { TechLowType } from '../../tech-low-type/entities/tech-low-type.entity';
import { JoinTable } from 'typeorm';
import { LegalPerson } from '../../legal-person/entities/legal-person.entity';

@ObjectType()
@Entity({ name: 'workflow-status-transition' })
export class WorkflowStatusTransition extends CBaseEntity {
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
    nullable: true,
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
  @Field(() => [TechLowType], {
    nullable: true,
    description: 'Tipo de baja técnica.',
  })
  techLowTypes?: TechLowType[];

  @ManyToMany(
    () => LegalPerson,
    (legalPerson: LegalPerson) => legalPerson.workflowStatusTransitions,
  )
  @JoinTable({
    name: 'workflow-status-transitions_legal-persons',
    joinColumn: {
      name: 'workflow_status_transition_id',
      referencedColumnName: 'id',
    },
    inverseJoinColumn: {
      name: 'legal_person_id',
      referencedColumnName: 'id',
    },
  })
  @Field(() => [LegalPerson], { nullable: true, description: 'Entidad' })
  legalPersons?: LegalPerson[];
}
