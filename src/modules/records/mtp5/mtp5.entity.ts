import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType('Mtp5')
@Entity({ name: 'mtp5_aggregates' })
export class Mtp5 {
  @PrimaryGeneratedColumn('increment')
  @Field(() => ID)
  id: number;

  @Column('json', { nullable: true })
  @Field(() => GraphQLJSON, { nullable: true })
  data: any;

}
