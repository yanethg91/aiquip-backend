import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType('Mtp42')
@Entity({ name: 'mtp4_2_records' })
export class Mtp42 {
  @PrimaryGeneratedColumn('increment')
  @Field(() => ID)
  id: number;

  @Column('json', { nullable: true })
  @Field(() => GraphQLJSON, { nullable: true })
  data: any;

}
