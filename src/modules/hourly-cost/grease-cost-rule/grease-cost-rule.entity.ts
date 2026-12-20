import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType('GreaseCostRule')
@Entity({ name: 'grease_cost_rules' })
export class GreaseCostRule {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  code: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  name: string;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  pricePerUnit: number;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  currency: string;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  consumptionPerHour: number;

  @Column('datetime', { nullable: true })
  @Field(() => Date, { nullable: true })
  effectiveDate: Date;

  @Column('boolean', { nullable: true })
  @Field(() => Boolean, { nullable: true })
  isActive: boolean;

}
