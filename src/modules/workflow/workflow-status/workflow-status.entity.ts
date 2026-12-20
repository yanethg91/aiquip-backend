import { Field, ID, ObjectType } from '@nestjs/graphql';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType('WorkflowStatus')
@Entity({ name: 'workflow_statuses' })
export class WorkflowStatus {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  name: string;

  @Column('integer', { nullable: true })
  @Field(() => Number, { nullable: true })
  typeId: number;
}
