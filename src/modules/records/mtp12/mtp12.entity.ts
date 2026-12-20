import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType('Mtp12')
@Entity({ name: 'mtp12_norms' })
export class Mtp12 {
  @PrimaryGeneratedColumn('increment')
  @Field(() => ID)
  id: number;

  @Column('json', { nullable: true })
  @Field(() => GraphQLJSON, { nullable: true })
  data: any;

}
