import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType('AnalysisC35')
@Entity({ name: 'analysis_c35' })
export class AnalysisC35 {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  year: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  month: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  brigade: string;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  tariffApplied: number;

  @Column('json', { nullable: true })
  @Field(() => GraphQLJSON, { nullable: true })
  chargeableTimeByWork: any;

  @Column('json', { nullable: true })
  @Field(() => GraphQLJSON, { nullable: true })
  chargeableTimeByEquipment: any;

  @Column('json', { nullable: true })
  @Field(() => GraphQLJSON, { nullable: true })
  verticalBalancing: any;

  @Column('json', { nullable: true })
  @Field(() => GraphQLJSON, { nullable: true })
  horizontalBalancing: any;

}
