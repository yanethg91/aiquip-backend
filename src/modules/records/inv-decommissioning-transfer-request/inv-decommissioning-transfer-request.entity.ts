import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType('InvDecommissioningTransferRequest')
@Entity({ name: 'inv_decommissioning_transfer_requests' })
export class InvDecommissioningTransferRequest {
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
  transferVariant: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  status: string;

  @Column('datetime', { nullable: true })
  @Field(() => Date, { nullable: true })
  requestDate: Date;

  @Column('datetime', { nullable: true })
  @Field(() => Date, { nullable: true })
  approvalDate: Date;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  reason: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  approverName: string;

  @Column('json', { nullable: true })
  @Field(() => GraphQLJSON, { nullable: true })
  data: any;

}
