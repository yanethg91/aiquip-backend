import { Field, ID, InputType, ObjectType } from '@nestjs/graphql';
import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Equipment } from '../equipment/equipment.entity';

/**
 * Depreciación del equipo (RF-INV-08/09).
 * Fórmulas oficiales (Resolución 701/2015, depreciación lineal):
 *   DA = (Valor de adquisición + gastos de instalación) × tasa anual
 *   DAcum = Σ DA de los años transcurridos desde la fecha de explotación
 *   VC = Valor inicial + avalúos + RG capitalizadas − DAcum
 *   VR = Valor de reposición − DAcum
 */
@ObjectType('Depreciation')
@Entity({ name: 'depreciations' })
export class Depreciation {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @OneToOne(() => Equipment, { nullable: true })
  @JoinColumn({ name: 'equipmentId' })
  @Field(() => Equipment, { nullable: true })
  equipment: any;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  equipmentId: string;

  @Column('decimal', { precision: 18, scale: 2, nullable: true })
  @Field(() => Number, { nullable: true })
  initialValue: number;

  @Column('decimal', { precision: 18, scale: 2, nullable: true })
  @Field(() => Number, { nullable: true })
  bookValue: number;

  @Column('decimal', { precision: 10, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  rateDepreciation: number;

  @Column('decimal', { precision: 18, scale: 2, nullable: true })
  @Field(() => Number, { nullable: true })
  accumulatedDepreciation: number;

  @Column('decimal', { precision: 18, scale: 2, nullable: true })
  @Field(() => Number, { nullable: true })
  residualValue: number;
}

@InputType()
export class CreateDepreciationInput {
  @Field(() => String, { nullable: true })
  equipmentId?: string;

  @Field(() => Number, { nullable: true })
  initialValue?: number;

  @Field(() => Number, { nullable: true })
  bookValue?: number;

  @Field(() => Number, { nullable: true })
  rateDepreciation?: number;

  @Field(() => Number, { nullable: true })
  accumulatedDepreciation?: number;

  @Field(() => Number, { nullable: true })
  residualValue?: number;
}

@InputType()
export class UpdateDepreciationInput extends CreateDepreciationInput {
  @Field(() => String)
  id: string;
}
