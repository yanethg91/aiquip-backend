import { ObjectType, Field } from '@nestjs/graphql';
import { Column, Entity, ManyToMany } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { TechLowTypeRules } from '../../../config/rules/tech-low-type.rules';
import { AutoMap } from '@automapper/classes';
import { WorkflowStatusTransition } from '../../workflow-status-transition/entities/workflow-status-transition.entity';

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
}
