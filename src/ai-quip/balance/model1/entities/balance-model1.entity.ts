import { AutoMap } from '@automapper/classes';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, Index, Unique } from 'typeorm';

@ObjectType()
@Entity({ name: 'balance_model1' })
@Unique(['entityCode', 'provinceCode', 'year', 'periodType', 'equipmentCode'])
@Index(['entityCode', 'year', 'periodType'])
@Index(['brandModel', 'year'])
export class BalanceModel1 extends CBaseEntity {
  @Column({ type: 'varchar', length: 20, name: 'entity_code' })
  @Field({ description: 'Código de entidad (REEUP)' })
  @AutoMap()
  entityCode: string;

  @Column({ type: 'varchar', length: 20, name: 'province_code' })
  @Field({ description: 'Código de provincia' })
  @AutoMap()
  provinceCode: string;

  @Column({ type: 'varchar', length: 10, name: 'year' })
  @Field({ description: 'Año' })
  @AutoMap()
  year: string;

  @Column({ type: 'varchar', length: 10, name: 'period_type' })
  @Field({ description: 'Tipo de período: BASE, PLAN' })
  @AutoMap()
  periodType: 'BASE' | 'PLAN';

  // Identificación (cols 1-6)
  @Column({ type: 'varchar', length: 50, name: 'equipment_code' })
  @Field({ description: 'Código de equipo' })
  @AutoMap()
  equipmentCode: string;

  @Column({ type: 'varchar', length: 50, name: 'equipment_type' })
  @Field({ description: 'Tipo de equipo' })
  @AutoMap()
  equipmentType: string;

  @Column({ type: 'varchar', length: 100, name: 'brand_model' })
  @Field({ description: 'Marca-Modelo' })
  @AutoMap()
  brandModel: string;

  @Column({ type: 'varchar', length: 50, name: 'country' })
  @Field({ description: 'País de origen' })
  @AutoMap()
  country: string;

  @Column({ type: 'jsonb', name: 'technical_params', nullable: true })
  @Field({ description: 'Parámetros técnicos', nullable: true })
  @AutoMap()
  technicalParams?: any;

  @Column({ type: 'decimal', precision: 14, scale: 2, name: 'unit_price' })
  @Field(() => Int, { description: 'Precio unitario' })
  @AutoMap()
  unitPrice: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    name: 'consumption_index',
  })
  @Field(() => Int, { description: 'Índice de consumo' })
  @AutoMap()
  consumptionIndex: number;

  // Inventario Total (cols 7-9)
  @Column({ type: 'int', default: 0, name: 'total_inventory' })
  @Field(() => Int, { description: 'Inventario total', defaultValue: 0 })
  @AutoMap()
  totalInventory: number;

  @Column({ type: 'int', default: 0, name: 'paralyzed_inventory' })
  @Field(() => Int, { description: 'Inventario paralizado', defaultValue: 0 })
  @AutoMap()
  paralyzedInventory: number;

  @Column({ type: 'int', default: 0, name: 'active_park' })
  @Field(() => Int, {
    description: 'Parque activo (calculado: total - paralizado)',
    defaultValue: 0,
  })
  @AutoMap()
  activePark: number;

  // Inventario Año Base (cols 10-11)
  @Column({ type: 'int', default: 0, name: 'base_year_quantity' })
  @Field(() => Int, { description: 'Cantidad año base', defaultValue: 0 })
  @AutoMap()
  baseYearQuantity: number;

  @Column({
    type: 'decimal',
    precision: 14,
    scale: 2,
    default: 0,
    name: 'base_year_value',
  })
  @Field(() => Int, { description: 'Valor año base', defaultValue: 0 })
  @AutoMap()
  baseYearValue: number;

  // Balance (cols 12-15) S, B, R, A
  @Column({ type: 'int', default: 0, name: 'surplus' })
  @Field(() => Int, { description: 'Sobrantes (S)', defaultValue: 0 })
  @AutoMap()
  surplus: number;

  @Column({ type: 'int', default: 0, name: 'write_offs' })
  @Field(() => Int, { description: 'Bajas (B)', defaultValue: 0 })
  @AutoMap()
  writeOffs: number;

  @Column({ type: 'int', default: 0, name: 'replacement' })
  @Field(() => Int, { description: 'Reposición (R)', defaultValue: 0 })
  @AutoMap()
  replacement: number;

  @Column({ type: 'int', default: 0, name: 'expansion' })
  @Field(() => Int, { description: 'Ampliación (A)', defaultValue: 0 })
  @AutoMap()
  expansion: number;

  // Necesidad Año Plan (cols 16-17)
  @Column({ type: 'int', default: 0, name: 'plan_year_total_need' })
  @Field(() => Int, {
    description: 'Necesidad total año plan',
    defaultValue: 0,
  })
  @AutoMap()
  planYearTotalNeed: number;

  @Column({ type: 'int', default: 0, name: 'plan_year_to_repair' })
  @Field(() => Int, {
    description: 'Equipos a reparar año plan',
    defaultValue: 0,
  })
  @AutoMap()
  planYearToRepair: number;

  // Rangos de Edad (cols 18-21)
  @Column({ type: 'int', default: 0, name: 'age_0_4' })
  @Field(() => Int, { description: 'Edad 0-4 años', defaultValue: 0 })
  @AutoMap()
  age0_4: number;

  @Column({ type: 'int', default: 0, name: 'age_5_9' })
  @Field(() => Int, { description: 'Edad 5-9 años', defaultValue: 0 })
  @AutoMap()
  age5_9: number;

  @Column({ type: 'int', default: 0, name: 'age_10_14' })
  @Field(() => Int, { description: 'Edad 10-14 años', defaultValue: 0 })
  @AutoMap()
  age10_14: number;

  @Column({ type: 'int', default: 0, name: 'age_15_plus' })
  @Field(() => Int, { description: 'Edad 15+ años', defaultValue: 0 })
  @AutoMap()
  age15plus: number;

  // Valor Inventario Plan (col 22-23)
  @Column({
    type: 'decimal',
    precision: 14,
    scale: 2,
    default: 0,
    name: 'plan_inventory_value',
  })
  @Field(() => Int, { description: 'Valor inventario plan', defaultValue: 0 })
  @AutoMap()
  planInventoryValue: number;

  @Column({ type: 'boolean', default: false, name: 'is_frozen' })
  @Field({
    description: 'Balance congelado (certificado)',
    defaultValue: false,
  })
  @AutoMap()
  isFrozen: boolean;

  @Column({
    type: 'varchar',
    length: 100,
    name: 'certified_by',
    nullable: true,
  })
  @Field({ description: 'Certificado por', nullable: true })
  @AutoMap()
  certifiedBy?: string;

  @Column({ type: 'date', name: 'certified_date', nullable: true })
  @Field({ description: 'Fecha de certificación', nullable: true })
  @AutoMap()
  certifiedDate?: Date;
}
