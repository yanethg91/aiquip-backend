import { AutoMap } from '@automapper/classes';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, Index, Unique } from 'typeorm';

@ObjectType()
@Entity({ name: 'balance_model2' })
@Unique(['entityCode', 'year', 'columnType'])
@Index(['entityCode', 'year'])
export class BalanceModel2 extends CBaseEntity {
  @Column({ type: 'varchar', length: 20, name: 'entity_code' })
  @Field({ description: 'Código de entidad (REEUP)' })
  @AutoMap()
  entityCode: string;

  @Column({ type: 'varchar', length: 10, name: 'year' })
  @Field({ description: 'Año' })
  @AutoMap()
  year: string;

  @Column({ type: 'varchar', length: 10, name: 'column_type' })
  @Field({ description: 'Tipo de columna: PREVIOUS, BASE, PLAN' })
  @AutoMap()
  columnType: 'PREVIOUS' | 'BASE' | 'PLAN';

  // 33 filas oficiales del Modelo 2
  @Column({
    type: 'decimal',
    precision: 18,
    scale: 2,
    nullable: true,
    name: 'f1',
  })
  @Field(() => Int, { description: 'f1: Valor de producción', nullable: true })
  @AutoMap()
  f1?: number;

  @Column({
    type: 'decimal',
    precision: 18,
    scale: 2,
    nullable: true,
    name: 'f2',
  })
  @Field(() => Int, { description: 'f2: Valor de inventario', nullable: true })
  @AutoMap()
  f2?: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 4,
    nullable: true,
    name: 'f3',
  })
  @Field(() => Int, { description: 'f3: RFB = f1/f2', nullable: true })
  @AutoMap()
  f3?: number;

  @Column({
    type: 'decimal',
    precision: 14,
    scale: 2,
    nullable: true,
    name: 'f4',
  })
  @Field(() => Int, { description: 'f4: FHE plan', nullable: true })
  @AutoMap()
  f4?: number;

  @Column({
    type: 'decimal',
    precision: 14,
    scale: 2,
    nullable: true,
    name: 'f5',
  })
  @Field(() => Int, { description: 'f5: FHB', nullable: true })
  @AutoMap()
  f5?: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 4,
    nullable: true,
    name: 'f6',
  })
  @Field(() => Int, { description: 'f6: CT = f4/f5', nullable: true })
  @AutoMap()
  f6?: number;

  @Column({
    type: 'decimal',
    precision: 14,
    scale: 2,
    nullable: true,
    name: 'f7',
  })
  @Field(() => Int, { description: 'f7: HP plan', nullable: true })
  @AutoMap()
  f7?: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: true,
    name: 'f8',
  })
  @Field(() => Int, { description: 'f8: UP %', nullable: true })
  @AutoMap()
  f8?: number;

  @Column({
    type: 'decimal',
    precision: 14,
    scale: 2,
    nullable: true,
    name: 'f9',
  })
  @Field(() => Int, { description: 'f9: MB plan', nullable: true })
  @AutoMap()
  f9?: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: true,
    name: 'f10',
  })
  @Field(() => Int, { description: 'f10: FHE/MB', nullable: true })
  @AutoMap()
  f10?: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: true,
    name: 'f11',
  })
  @Field(() => Int, { description: 'f11: HP/MB', nullable: true })
  @AutoMap()
  f11?: number;

  @Column({
    type: 'decimal',
    precision: 14,
    scale: 2,
    nullable: true,
    name: 'f12',
  })
  @Field(() => Int, { description: 'f12: HMTP', nullable: true })
  @AutoMap()
  f12?: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: true,
    name: 'f13',
  })
  @Field(() => Int, { description: 'f13: %MTP', nullable: true })
  @AutoMap()
  f13?: number;

  @Column({
    type: 'decimal',
    precision: 14,
    scale: 2,
    nullable: true,
    name: 'f14',
  })
  @Field(() => Int, { description: 'f14: HRG', nullable: true })
  @AutoMap()
  f14?: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: true,
    name: 'f15',
  })
  @Field(() => Int, { description: 'f15: %RG', nullable: true })
  @AutoMap()
  f15?: number;

  @Column({
    type: 'decimal',
    precision: 14,
    scale: 2,
    nullable: true,
    name: 'f16',
  })
  @Field(() => Int, { description: 'f16: HROT', nullable: true })
  @AutoMap()
  f16?: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: true,
    name: 'f17',
  })
  @Field(() => Int, { description: 'f17: %ROT', nullable: true })
  @AutoMap()
  f17?: number;

  @Column({
    type: 'decimal',
    precision: 14,
    scale: 2,
    nullable: true,
    name: 'f18',
  })
  @Field(() => Int, { description: 'f18: HFO', nullable: true })
  @AutoMap()
  f18?: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: true,
    name: 'f19',
  })
  @Field(() => Int, { description: 'f19: %FO', nullable: true })
  @AutoMap()
  f19?: number;

  @Column({
    type: 'decimal',
    precision: 14,
    scale: 2,
    nullable: true,
    name: 'f20',
  })
  @Field(() => Int, { description: 'f20: HLL', nullable: true })
  @AutoMap()
  f20?: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: true,
    name: 'f21',
  })
  @Field(() => Int, { description: 'f21: %LL', nullable: true })
  @AutoMap()
  f21?: number;

  @Column({
    type: 'decimal',
    precision: 14,
    scale: 2,
    nullable: true,
    name: 'f22',
  })
  @Field(() => Int, { description: 'f22: HOC', nullable: true })
  @AutoMap()
  f22?: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: true,
    name: 'f23',
  })
  @Field(() => Int, { description: 'f23: %OC', nullable: true })
  @AutoMap()
  f23?: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: true,
    name: 'f24',
  })
  @Field(() => Int, {
    description: 'f24: CDT = 100 - (f13+f15+f17)',
    nullable: true,
  })
  @AutoMap()
  f24?: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: true,
    name: 'f25',
  })
  @Field(() => Int, {
    description: 'f25: Promedio de trabajadores',
    nullable: true,
  })
  @AutoMap()
  f25?: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: true,
    name: 'f26',
  })
  @Field(() => Int, { description: 'f26: PT = f1*1000/f25', nullable: true })
  @AutoMap()
  f26?: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: true,
    name: 'f27',
  })
  @Field(() => Int, { description: 'f27: MB/MMP = f9*1000/f1', nullable: true })
  @AutoMap()
  f27?: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: true,
    name: 'f28',
  })
  @Field(() => Int, {
    description: 'f28: MB/1000T = f9*1000/f25',
    nullable: true,
  })
  @AutoMap()
  f28?: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: true,
    name: 'f29',
  })
  @Field(() => Int, { description: 'f29: EEHP = f1/f7', nullable: true })
  @AutoMap()
  f29?: number;

  @Column({
    type: 'decimal',
    precision: 14,
    scale: 2,
    nullable: true,
    name: 'f30',
  })
  @Field(() => Int, { description: 'f30: VPM = f2/f9', nullable: true })
  @AutoMap()
  f30?: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: true,
    name: 'f31',
  })
  @Field(() => Int, { description: 'f31: EEMB = f1/f9', nullable: true })
  @AutoMap()
  f31?: number;

  @Column({
    type: 'decimal',
    precision: 18,
    scale: 2,
    nullable: true,
    name: 'f32',
  })
  @Field(() => Int, {
    description: 'f32: Valor trabajos mecanizados',
    nullable: true,
  })
  @AutoMap()
  f32?: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: true,
    name: 'f33',
  })
  @Field(() => Int, { description: 'f33: GM = f32*100/f1', nullable: true })
  @AutoMap()
  f33?: number;

  // Diferencia y Relación Plan/Base
  @Column({
    type: 'decimal',
    precision: 14,
    scale: 2,
    nullable: true,
    name: 'diff_plan_base',
  })
  @Field(() => Int, { description: 'Diferencia Plan - Base', nullable: true })
  @AutoMap()
  diffPlanBase?: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 4,
    nullable: true,
    name: 'ratio_plan_base',
  })
  @Field(() => Int, { description: 'Relación Plan / Base', nullable: true })
  @AutoMap()
  ratioPlanBase?: number;
}
