import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { GreaseType } from '../../nomenclators/grease-type/grease-type.entity';

@ObjectType('Grease')
@Entity({ name: 'greases' })
export class Grease {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  name: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  description: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  manufacturer: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  partNumber: string;

  @ManyToOne(() => GreaseType, { nullable: true })
  @JoinColumn({ name: 'greaseTypeId' })
  @Field(() => GreaseType, { nullable: true })
  greaseType: GreaseType;

}
