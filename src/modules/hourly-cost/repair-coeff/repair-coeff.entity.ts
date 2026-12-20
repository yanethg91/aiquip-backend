import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

export enum CategoryEnum {
  TERRESTRE = 'TERRESTRE',
  MARITIMO = 'MARITIMO',
}

registerEnumType(CategoryEnum, { name: 'CategoryEnum' });

@ObjectType('RepairCoeff')
@Entity({ name: 'repair_coeffs' })
export class RepairCoeff {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  code: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  name: string;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  value: number;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  category: string;

  @Column('simple-enum', { enum: CategoryEnum, nullable: true })
  @Field(() => CategoryEnum, { nullable: true })
  category: CategoryEnum;

}
