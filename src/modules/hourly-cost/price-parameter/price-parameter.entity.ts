import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType('PriceParameter')
@Entity({ name: 'price_parameters' })
export class PriceParameter {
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
  value: number;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  unit: string;

  @Column('datetime', { nullable: true })
  @Field(() => Date, { nullable: true })
  effectiveDate: Date;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  source: string;

}
