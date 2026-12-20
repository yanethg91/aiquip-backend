import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, Index } from 'typeorm';

@ObjectType()
@Entity({ name: 'inv_depreciation' })
@Index(['entityCode', 'sigla', 'year'])
export class InvDepreciation extends CBaseEntity {
  @Column({ type: 'varchar', length: 20, name: 'entity_code' })
  @Field({ description: 'Código de entidad (REEUP)' })
  @AutoMap()
  entityCode: string;

  @Column({ type: 'varchar', length: 50, name: 'sigla' })
  @Field({ description: 'Sigla del equipo' })
  @AutoMap()
  sigla: string;

  @Column({ type: 'varchar', length: 10, name: 'year' })
  @Field({ description: 'Año' })
  @AutoMap()
  year: string;

  @Column({
    type: 'decimal',
    precision: 14,
    scale: 2,
    default: 0,
    name: 'initial_value',
  })
  @Field({ description: 'Valor inicial', defaultValue: 0 })
  @AutoMap()
  initialValue: number;

  @Column({
    type: 'decimal',
    precision: 14,
    scale: 2,
    default: 0,
    name: 'appraisal_value',
  })
  @Field({ description: 'Valor de avalúo', defaultValue: 0 })
  @AutoMap()
  appraisalValue: number;

  @Column({
    type: 'decimal',
    precision: 14,
    scale: 2,
    default: 0,
    name: 'major_repair_cost',
  })
  @Field({ description: 'Costo de reparación general', defaultValue: 0 })
  @AutoMap()
  majorRepairCost: number;

  @Column({
    type: 'decimal',
    precision: 14,
    scale: 2,
    default: 0,
    name: 'accumulated_depreciation',
  })
  @Field({ description: 'Depreciación acumulada', defaultValue: 0 })
  @AutoMap()
  accumulatedDepreciation: number;

  @Column({
    type: 'decimal',
    precision: 5,
    scale: 2,
    default: 0,
    name: 'annual_rate',
  })
  @Field({ description: 'Tasa anual de depreciación', defaultValue: 0 })
  @AutoMap()
  annualRate: number;

  @Column({
    type: 'decimal',
    precision: 14,
    scale: 2,
    default: 0,
    name: 'book_value',
  })
  @Field({ description: 'Valor contable', defaultValue: 0 })
  @AutoMap()
  bookValue: number;

  @Column({
    type: 'decimal',
    precision: 14,
    scale: 2,
    default: 0,
    name: 'residual_value',
  })
  @Field({ description: 'Valor residual', defaultValue: 0 })
  @AutoMap()
  residualValue: number;

  @Column({ type: 'boolean', default: false, name: 'is_calculated' })
  @Field({ description: 'Depreciación calculada', defaultValue: false })
  @AutoMap()
  isCalculated: boolean;
}
