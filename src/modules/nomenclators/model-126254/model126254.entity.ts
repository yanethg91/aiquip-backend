import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Uom } from '../../uom/uom.entity';

@ObjectType('Model126254')
@Entity({ name: 'model_126254' })
export class Model126254 {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  item: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  description: string;

  @ManyToOne(() => Uom, { nullable: true })
  @JoinColumn({ name: 'uomId' })
  @Field(() => Uom, { nullable: true })
  uom: Uom;

}
