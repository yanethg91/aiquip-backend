import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

export enum GradeEnum {
  II = 'II',
  III = 'III',
  IV = 'IV',
  V = 'V',
  VI = 'VI',
  VII = 'VII',
  VIII = 'VIII',
}

registerEnumType(GradeEnum, { name: 'GradeEnum' });

@ObjectType('SalaryScale')
@Entity({ name: 'salary_scales' })
export class SalaryScale {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  code: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  name: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  grade: string;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  hourlyRate: number;

  @Column('boolean', { nullable: true })
  @Field(() => Boolean, { nullable: true })
  includesCharges: boolean;

  @Column('datetime', { nullable: true })
  @Field(() => Date, { nullable: true })
  effectiveDate: Date;

  @Column('simple-enum', { enum: GradeEnum, nullable: true })
  @Field(() => GradeEnum, { nullable: true })
  grade: GradeEnum;

}
