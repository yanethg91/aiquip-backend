import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

export enum TypeEnum {
  RESIDUAL_VALUE = 'RESIDUAL_VALUE',
  FIRE_INSURANCE_PREMIUM = 'FIRE_INSURANCE_PREMIUM',
  AVERAGE_POWER = 'AVERAGE_POWER',
  HANDLING_LOSS = 'HANDLING_LOSS',
  MOTOR_OIL = 'MOTOR_OIL',
  MAINTENANCE_REPAIR = 'MAINTENANCE_REPAIR',
  UTILITY = 'UTILITY',
}

registerEnumType(TypeEnum, { name: 'TypeEnum' });

@ObjectType('Coefficient')
@Entity({ name: 'coefficients' })
export class Coefficient {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  type: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  name: string;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  value: number;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  description: string;

  @Column('simple-enum', { enum: TypeEnum, nullable: true })
  @Field(() => TypeEnum, { nullable: true })
  type: TypeEnum;

}
