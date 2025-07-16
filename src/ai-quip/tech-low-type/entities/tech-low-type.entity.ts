import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Column, Entity, ManyToMany, OneToMany } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { TechLowTypeRules } from '../../../config/rules/tech-low-type.rules';
import { AutoMap } from '@automapper/classes';
import { WorkflowStatusTransition } from '../../workflow-status-transition/entities/workflow-status-transition.entity';
import { RequestsForTransfersDowngrades } from '../../../ai-quip/requests-for-transfers-downgrades/entities/requests-for-transfers-downgrades.entity';
import { TransferDowngradeTypeRules } from '../../../config/rules/transfer-downgrade-type.rules';
import { RequestsForTechnicalDowngrades } from '../../../ai-quip/requests-for-technical-downgrades/entities/requests-for-technical-downgrades.entity';

@ObjectType()
@Entity({ name: 'tech-low-type' })
export class TechLowType extends CBaseEntity {
  @Column({
    type: 'varchar',
    unique: TechLowTypeRules.nameUnique,
    length: TechLowTypeRules.nameLength,
    nullable: TechLowTypeRules.nameNull,
  })
  @Field(() => String, { nullable: TechLowTypeRules.nameNull })
  @AutoMap()
  name: string;

  @ManyToMany(
    () => WorkflowStatusTransition,
    (trans: WorkflowStatusTransition) => trans.techLowTypes,
  )
  @Field(() => [WorkflowStatusTransition], { nullable: true })
  workflowStatusTransitions?: WorkflowStatusTransition[];

  //RequestsForTransfersDowngrades-Relation
  @OneToMany(
    () => RequestsForTransfersDowngrades,
    (requestsForTransfersDowngrades) =>
      requestsForTransfersDowngrades.downgradeType,
  )
  @Field(() => [RequestsForTransfersDowngrades], {
    description: TransferDowngradeTypeRules.transferRequestRelation,
  })
  @AutoMap()
  requestsForTransfersDowngrades: RequestsForTransfersDowngrades[];

  //RequestsForTechnicalDowngrades-Relation
  @OneToMany(
    () => RequestsForTechnicalDowngrades,
    (requestForTechnicalDowngrades) =>
      requestForTechnicalDowngrades.downgradeType,
  )
  @Field(() => [RequestsForTechnicalDowngrades], {
    description: TransferDowngradeTypeRules.transferRequestRelation,
  })
  @AutoMap()
  requestForTechnicalDowngrades: RequestsForTechnicalDowngrades[];

  @Column({ type: 'int', nullable: true, name: 'type_id' })
  @Field(() => Int, { nullable: true })
  @AutoMap()
  typeId?: number;
}
