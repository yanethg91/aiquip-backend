import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType('InvTransfer')
@Entity({ name: 'inv_transfers' })
export class InvTransfer {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  entityCode: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  sigla: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  transferType: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  fromUeb: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  toUeb: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  fromCompany: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  toCompany: string;

  @Column('json', { nullable: true })
  @Field(() => GraphQLJSON, { nullable: true })
  data: any;

}
