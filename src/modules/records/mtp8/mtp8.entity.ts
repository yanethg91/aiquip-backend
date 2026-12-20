import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType('Mtp8')
@Entity({ name: 'mtp8_spare_parts' })
export class Mtp8 {
  @PrimaryGeneratedColumn('increment')
  @Field(() => ID)
  id: number;

  @Column('json', { nullable: true })
  @Field(() => GraphQLJSON, { nullable: true })
  data: any;

}
