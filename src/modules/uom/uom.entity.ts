import { Field, ID, ObjectType } from '@nestjs/graphql';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType('UomSystem')
@Entity({ name: 'uom_systems' })
export class UomSystem {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  name: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  initials: string;
}

@ObjectType('Uom')
@Entity({ name: 'uoms' })
export class Uom {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  name: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  symbol: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  description: string;

  @ManyToOne(() => UomSystem, { nullable: true })
  @JoinColumn({ name: 'uomSystemId' })
  @Field(() => UomSystem, { nullable: true })
  uomSystem: UomSystem;
}
