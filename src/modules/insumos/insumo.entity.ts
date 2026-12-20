import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

export enum InsumoClassification {
  COMBUSTIBLE = 'COMBUSTIBLE',
  GRASA = 'GRASA',
  ACEITE_MOTOR = 'ACEITE_MOTOR',
  ACEITE_HIDRAULICO = 'ACEITE_HIDRAULICO',
  ACEITE_TRANSMISION = 'ACEITE_TRANSMISION',
}

registerEnumType(InsumoClassification, { name: 'InsumoClassification' });

@ObjectType('InsumoPrice')
@Entity({ name: 'insumo_prices' })
export class InsumoPrice {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @ManyToOne(() => Insumo, { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'insumoId' })
  @Field(() => Insumo, { nullable: true })
  insumo: any;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  insumoId: string;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  price: number;

  @Column('datetime', { nullable: true })
  @Field(() => Date, { nullable: true })
  startDate: Date;

  @Column('datetime', { nullable: true })
  @Field(() => Date, { nullable: true })
  endDate: Date;

  @Column('boolean', { nullable: true })
  @Field(() => Boolean, { nullable: true })
  isCurrent: boolean;
}

@ObjectType('Insumo')
@Entity({ name: 'insumos' })
export class Insumo {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  description: string;

  @Column('simple-enum', { enum: InsumoClassification, nullable: true })
  @Field(() => InsumoClassification, { nullable: true })
  classification: InsumoClassification;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  currentPrice: number;
}
