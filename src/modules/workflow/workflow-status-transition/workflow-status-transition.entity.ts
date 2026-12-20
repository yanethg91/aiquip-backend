import { Field, ID, ObjectType } from '@nestjs/graphql';
import { Column, Entity, JoinColumn, JoinTable, ManyToMany, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { WorkflowStatus } from '../workflow-status/workflow-status.entity';
import { TechLowType } from '../tech-low-type/tech-low-type.entity';
import { LegalPerson } from '../../legal-person/legal-person.entity';

/**
 * Transición configurada del flujo de trabajo de bajas/traslados (RF-NOM-11):
 * define qué estados son válidos según el tipo de baja y el nivel (UEB,
 * empresa, grupo, MICONS) representado por las entidades autorizadas.
 */
@ObjectType('WorkflowStatusTransition')
@Entity({ name: 'workflow_status_transitions' })
export class WorkflowStatusTransition {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('boolean', { nullable: true })
  @Field(() => Boolean, { nullable: true })
  techDischarge: boolean;

  @Column('boolean', { nullable: true })
  @Field(() => Boolean, { nullable: true })
  transfExtStructure: boolean;

  @Column('boolean', { nullable: true })
  @Field(() => Boolean, { nullable: true })
  transfAnotherOsde: boolean;

  @Column('boolean', { nullable: true })
  @Field(() => Boolean, { nullable: true })
  transfStructureSameOsde: boolean;

  @Column('boolean', { nullable: true })
  @Field(() => Boolean, { nullable: true })
  transfUebSameStructure: boolean;

  @ManyToOne(() => WorkflowStatus, { nullable: true })
  @JoinColumn({ name: 'initialWorkflowStatusId' })
  @Field(() => WorkflowStatus, { nullable: true })
  initialWorkflowStatus: WorkflowStatus;

  @ManyToOne(() => WorkflowStatus, { nullable: true })
  @JoinColumn({ name: 'finalWorkflowStatusId' })
  @Field(() => WorkflowStatus, { nullable: true })
  finalWorkflowStatus: WorkflowStatus;

  @ManyToMany(() => TechLowType, { nullable: true })
  @JoinTable({ name: 'wst_tech_low_types' })
  @Field(() => [TechLowType], { nullable: 'items' })
  techLowTypes: TechLowType[];

  @ManyToMany(() => LegalPerson, { nullable: true })
  @JoinTable({ name: 'wst_legal_persons' })
  @Field(() => [LegalPerson], { nullable: 'items' })
  legalPersons: LegalPerson[];
}

@ObjectType('CreateWfsTransitionResult')
export class CreateWfsTransitionResult {
  @Field(() => Boolean)
  success: boolean;

  @Field(() => Number)
  createdCount: number;

  @Field(() => Number)
  skippedCount: number;

  @Field(() => [ID], { nullable: 'itemsAndList' })
  existingTechLowTypeIds: string[];

  @Field(() => String, { nullable: true })
  message?: string;
}
