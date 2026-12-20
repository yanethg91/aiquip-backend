import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType('InvComponent')
@Entity({ name: 'inv_components' })
export class InvComponent {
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
  componentType: string;

  @Column('datetime', { nullable: true })
  @Field(() => Date, { nullable: true })
  deliveryDate: Date;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  componentSerial: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  componentState: string;

  @Column('json', { nullable: true })
  @Field(() => GraphQLJSON, { nullable: true })
  data: any;

}
