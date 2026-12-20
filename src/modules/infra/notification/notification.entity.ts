import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType('Notification')
@Entity({ name: 'notifications' })
export class Notification {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  title: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  message: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  type: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  userId: string;

  @Column('boolean', { nullable: true })
  @Field(() => Boolean, { nullable: true })
  read: boolean;

}
