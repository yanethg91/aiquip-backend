import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType('Country')
@Entity({ name: 'countries' })
export class Country {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  name: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  code: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  codeM49: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  codeIsoAlpha3: string;

}
