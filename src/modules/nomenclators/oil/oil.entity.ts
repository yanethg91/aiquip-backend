import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { OilType } from '../../nomenclators/oil-type/oil-type.entity';

export enum ApplicationTypeEnum {
  MOTOR = 'MOTOR',
  HYDRAULIC = 'HYDRAULIC',
  TRANSMISSION = 'TRANSMISSION',
}

registerEnumType(ApplicationTypeEnum, { name: 'ApplicationTypeEnum' });

@ObjectType('Oil')
@Entity({ name: 'oils' })
export class Oil {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  name: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  applicationType: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  description: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  manufacturer: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  partNumber: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  viscosityGrade: string;

  @ManyToOne(() => OilType, { nullable: true })
  @JoinColumn({ name: 'oilTypeId' })
  @Field(() => OilType, { nullable: true })
  oilType: OilType;

  @Column('simple-enum', { enum: ApplicationTypeEnum, nullable: true })
  @Field(() => ApplicationTypeEnum, { nullable: true })
  applicationType: ApplicationTypeEnum;

}
