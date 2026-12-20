import { AutoMap } from '@automapper/classes';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, Index } from 'typeorm';

@ObjectType()
@Entity({ name: 'balance_c39_02_indicators' })
@Index(['entityCode', 'year'])
export class BalanceC3902 extends CBaseEntity {
  @Column({ type: 'varchar', length: 20, name: 'entity_code' })
  @Field({ description: 'Código de entidad' })
  @AutoMap()
  entityCode: string;

  @Column({ type: 'varchar', length: 10, name: 'year' })
  @Field({ description: 'Año' })
  @AutoMap()
  year: string;

  // Indicadores oficiales C-39-02
  @Column({
    type: 'decimal',
    precision: 10,
    scale: 4,
    name: 'shift_coefficient',
  })
  @Field(() => Int, { description: 'CT = FHE/FHB' })
  @AutoMap()
  shiftCoefficient: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, name: 'rg_index' })
  @Field(() => Int, { description: 'IRG = RG/FHE*100' })
  @AutoMap()
  rgIndex: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, name: 'mtp_index' })
  @Field(() => Int, { description: 'IMTP = MTP/FHE*100' })
  @AutoMap()
  mtpIndex: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, name: 'breakdown_index' })
  @Field(() => Int, { description: 'Rotura = ROT/FHE*100' })
  @AutoMap()
  breakdownIndex: number;

  @Column({ type: 'decimal', precision: 14, scale: 2, name: 'available_hours' })
  @Field(() => Int, { description: 'FHD = FHE - RG - MTP - ROT' })
  @AutoMap()
  availableHours: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    name: 'tech_availability',
  })
  @Field(() => Int, { description: 'CDT = FHD/FHE' })
  @AutoMap()
  techAvailability: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    name: 'productive_utilization',
  })
  @Field(() => Int, { description: 'UP = ProdReal/FHE*100' })
  @AutoMap()
  productiveUtilization: number;

  // Indicadores económicos (f26-f33 del Modelo 2)
  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    name: 'productivity',
    nullable: true,
  })
  @Field(() => Int, { description: 'PT = f1*1000/f25', nullable: true })
  @AutoMap()
  productivity?: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    name: 'mb_per_mmp',
    nullable: true,
  })
  @Field(() => Int, { description: 'MB/MMP = f9*1000/f1', nullable: true })
  @AutoMap()
  mbPerMmp?: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    name: 'mb_per_1000t',
    nullable: true,
  })
  @Field(() => Int, { description: 'MB/1000T = f9*1000/f25', nullable: true })
  @AutoMap()
  mbPer1000t?: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    name: 'eehp',
    nullable: true,
  })
  @Field(() => Int, { description: 'EEHP = f1/f7', nullable: true })
  @AutoMap()
  eehp?: number;

  @Column({
    type: 'decimal',
    precision: 14,
    scale: 2,
    name: 'vpm',
    nullable: true,
  })
  @Field(() => Int, { description: 'VPM = f2/f9', nullable: true })
  @AutoMap()
  vpm?: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    name: 'eemb',
    nullable: true,
  })
  @Field(() => Int, { description: 'EEMB = f1/f9', nullable: true })
  @AutoMap()
  eemb?: number;

  @Column({
    type: 'decimal',
    precision: 18,
    scale: 2,
    name: 'mechanized_work_value',
    nullable: true,
  })
  @Field(() => Int, {
    description: 'Valor trabajos mecanizados',
    nullable: true,
  })
  @AutoMap()
  mechanizedWorkValue?: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    name: 'mechanization_grade',
    nullable: true,
  })
  @Field(() => Int, { description: 'GM = f32*100/f1', nullable: true })
  @AutoMap()
  mechanizationGrade?: number;
}
