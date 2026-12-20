import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType('LegalPersonRegistry')
@Entity({ name: 'legal_person_registries' })
export class LegalPersonRegistry {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  registryType: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  nitCode: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  reeupCode: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  name: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  observation: string;

}
