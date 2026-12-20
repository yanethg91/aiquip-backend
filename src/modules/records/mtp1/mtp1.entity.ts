import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

export enum StatusEnum {
  DRAFT = 'DRAFT',
  APPROVED = 'APPROVED',
  EXECUTED = 'EXECUTED',
}

registerEnumType(StatusEnum, { name: 'StatusEnum' });

@ObjectType('Mtp1')
@Entity({ name: 'mtp1_plans' })
export class Mtp1 {
  @PrimaryGeneratedColumn('increment')
  @Field(() => ID)
  id: number;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  sigla: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  planYear: string;

  @Column('datetime', { nullable: true })
  @Field(() => Date, { nullable: true })
  approvedDate: Date;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  approvedBy: string;

  @Column('simple-enum', { enum: StatusEnum, nullable: true, default: 'DRAFT' })
  @Field(() => StatusEnum, { nullable: true })
  status: StatusEnum;

  @Column('json', { nullable: true })
  @Field(() => GraphQLJSON, { nullable: true })
  previousTwoYears: any;

  @Column('json', { nullable: true })
  @Field(() => GraphQLJSON, { nullable: true })
  firstSemesterCurrent: any;

  @Column('json', { nullable: true })
  @Field(() => GraphQLJSON, { nullable: true })
  estimatedCurrentYear: any;

  @Column('json', { nullable: true })
  @Field(() => GraphQLJSON, { nullable: true })
  estimatedPlanYear: any;

  @Column('json', { nullable: true })
  @Field(() => GraphQLJSON, { nullable: true })
  plannedServices: any;

  @Column('json', { nullable: true })
  @Field(() => GraphQLJSON, { nullable: true })
  pendingRGs: any;

  @CreateDateColumn()
  @Field(() => Date, { nullable: true })
  createdAt: Date;

  @UpdateDateColumn()
  @Field(() => Date, { nullable: true })
  updatedAt: Date;
}
