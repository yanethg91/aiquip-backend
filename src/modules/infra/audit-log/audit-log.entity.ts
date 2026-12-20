import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType('AuditLog')
@Entity({ name: 'audit_logs' })
export class AuditLog {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  entityCode: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  action: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  tableName: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  recordId: string;

  @Column('json', { nullable: true })
  @Field(() => GraphQLJSON, { nullable: true })
  oldValues: any;

  @Column('json', { nullable: true })
  @Field(() => GraphQLJSON, { nullable: true })
  newValues: any;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  userId: string;

  @Column('datetime', { nullable: true })
  @Field(() => Date, { nullable: true })
  createdAt: Date;

}
