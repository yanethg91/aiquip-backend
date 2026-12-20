import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType('InvDecommissioningDocument')
@Entity({ name: 'inv_decommissioning_documents' })
export class InvDecommissioningDocument {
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
  documentType: string;

  @Column('datetime', { nullable: true })
  @Field(() => Date, { nullable: true })
  documentDate: Date;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  content: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  filePath: string;

  @Column('json', { nullable: true })
  @Field(() => GraphQLJSON, { nullable: true })
  data: any;

}
