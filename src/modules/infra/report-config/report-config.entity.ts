import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType('ReportConfig')
@Entity({ name: 'report_configs' })
export class ReportConfig {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  entityCode: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  reportName: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  reportType: string;

  @Column('boolean', { nullable: true })
  @Field(() => Boolean, { nullable: true })
  isActive: boolean;

}
