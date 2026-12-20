import { Field, ID, ObjectType } from '@nestjs/graphql';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType('TechLowType')
@Entity({ name: 'tech_low_types' })
export class TechLowType {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  name: string;

  @Column('integer', { nullable: true })
  @Field(() => Number, { nullable: true })
  typeId: number;
}
