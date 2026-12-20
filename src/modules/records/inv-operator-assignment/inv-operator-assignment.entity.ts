import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType('InvOperatorAssignment')
@Entity({ name: 'inv_operator_assignments' })
export class InvOperatorAssignment {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  entityCode: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  operatorName: string;

  @Column('datetime', { nullable: true })
  @Field(() => Date, { nullable: true })
  fromDate: Date;

  @Column('datetime', { nullable: true })
  @Field(() => Date, { nullable: true })
  toDate: Date;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  laborFile: string;

  @Column('json', { nullable: true })
  @Field(() => GraphQLJSON, { nullable: true })
  data: any;

}
