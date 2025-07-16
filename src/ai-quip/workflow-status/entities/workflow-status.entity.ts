import { ObjectType, Field, Int } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, OneToMany } from 'typeorm';
import { WorkflowStatusRules } from '../../../config/rules/workflow-status.rules';
import { AutoMap } from '@automapper/classes';
import { WorkflowStatusTransition } from '../../workflow-status-transition/entities/workflow-status-transition.entity';
import { RequestsForTransfersDowngrades } from '../../../ai-quip/requests-for-transfers-downgrades/entities/requests-for-transfers-downgrades.entity';
import { RequestsForTechnicalDowngrades } from '../../../ai-quip/requests-for-technical-downgrades/entities/requests-for-technical-downgrades.entity';
import { RequestForDowngradeStateRules } from '../../../config/rules/request-for-downgrade-state.rules';

@ObjectType()
@Entity({ name: 'workflow-status' })
export class WorkflowStatus extends CBaseEntity {
  @Column({
    type: 'varchar',
    unique: WorkflowStatusRules.nameUnique,
    length: WorkflowStatusRules.nameLength,
    nullable: WorkflowStatusRules.nameNull,
  })
  @Field(() => String, {
    description: 'Nombre completo del estado de flujo de trabajo',
    nullable: WorkflowStatusRules.nameNull,
  })
  @AutoMap()
  name: string;

  @OneToMany(
    () => WorkflowStatusTransition,
    (wfSTrans: WorkflowStatusTransition) => wfSTrans.initialWorkflowStatus,
    {
      nullable: true,
    },
  )
  @Field(() => [WorkflowStatusTransition], { nullable: true })
  initialWorkflowStatusTransitions?: WorkflowStatusTransition[];

  @OneToMany(
    () => WorkflowStatusTransition,
    (wfSTrans: WorkflowStatusTransition) => wfSTrans.finalWorkflowStatus,
    {
      nullable: true,
    },
  )
  @Field(() => [WorkflowStatusTransition], { nullable: true })
  finalWorkflowStatusTransitions?: WorkflowStatusTransition[];

  @Column({ type: 'int', nullable: true, name: 'type_id' })
  @Field(() => Int, { nullable: true })
  @AutoMap()
  typeId?: number;

  //RequestForTechnicalDowngrade-Relation
  @OneToMany(() => RequestsForTechnicalDowngrades, (techD) => techD.state)
  @Field(() => [RequestsForTechnicalDowngrades], {
    description: RequestForDowngradeStateRules.techRequestRelation,
  })
  @AutoMap()
  requestsForTechnicalDowngrades: RequestsForTechnicalDowngrades[];

  //RequestsForTransfersDowngrades-Relation
  @OneToMany(
    () => RequestsForTransfersDowngrades,
    (transferDD) => transferDD.state,
  )
  @Field(() => [RequestsForTransfersDowngrades], {
    description: RequestForDowngradeStateRules.transferRequestRelation,
  })
  @AutoMap()
  requestsForTransfersDowngrades: RequestsForTransfersDowngrades[];
}
