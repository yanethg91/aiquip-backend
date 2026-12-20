import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType('DigitalExpediente')
@Entity({ name: 'digital_expedientes' })
export class DigitalExpediente {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  entityCode: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  year: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  documentType: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  documentNumber: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  filePath: string;

}
