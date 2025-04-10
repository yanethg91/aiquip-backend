import { ObjectType, Field, Int } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity } from 'typeorm';
import { WorkflowStatusRules } from '../../../config/rules/workflow-status.rules';
import { AutoMap } from '@automapper/classes';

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
}
