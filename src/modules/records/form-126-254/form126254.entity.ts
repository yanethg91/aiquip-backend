import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType('Form126254')
@Entity({ name: 'form_126_254' })
export class Form126254 {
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

  @Column('json', { nullable: true })
  @Field(() => GraphQLJSON, { nullable: true })
  data: any;

}
