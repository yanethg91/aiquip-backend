import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType('Mtp13')
@Entity({ name: 'mtp13_records' })
export class Mtp13 {
  @PrimaryGeneratedColumn('increment')
  @Field(() => ID)
  id: number;

  @Column('json', { nullable: true })
  @Field(() => GraphQLJSON, { nullable: true })
  data: any;

}
