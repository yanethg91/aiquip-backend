import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType('InvTechnicalSheet')
@Entity({ name: 'inv_technical_sheets' })
export class InvTechnicalSheet {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  entityCode: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  sigla: string;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  motorPower: number;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  motorBrand: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  motorModel: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  motorSerial: string;

  @Column('json', { nullable: true })
  @Field(() => GraphQLJSON, { nullable: true })
  baseParameters: any;

  @Column('json', { nullable: true })
  @Field(() => GraphQLJSON, { nullable: true })
  data: any;

}
