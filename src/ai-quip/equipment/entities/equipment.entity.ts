import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { CurrentSituation } from '../../../ai-quip/current-situation/entities/current-situation.entity';
import { Depreciation } from '../../../ai-quip/depreciation/entities/depreciation.entity';
import { EquipmentClassifier } from '../../../ai-quip/equipment-classifier/entities/equipment-classifier.entity';
import { EquipmentBattery } from '../../../ai-quip/equipment-content/equipment-battery/entities/equipment-battery.entity';
import { EquipmentEngine } from '../../../ai-quip/equipment-content/equipment-engine/entities/equipment-engine.entity';
import { EquipmentWheel } from '../../../ai-quip/equipment-content/equipment-wheel/entities/equipment-wheel.entity';
import { Province } from '../../../ai-quip/province/entities/province.entity';
import { TechnicalState } from '../../../ai-quip/technical-state/entities/technical-state.entity';
import { Uom } from '../../../ai-quip/uom/entities/uom.entity';
import { EquipmentRules } from '../../../config/rules/equipment.rules';
import {
  Column,
  Entity,
  JoinColumn,
  JoinTable,
  ManyToMany,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { LegalPerson } from '../../legal-person/entities/legal-person.entity';
import { CurrentSituationTemp } from '../../current-situation-temp/entities/current-situation-temp.entity';
import { IsOptional } from '@nestjs/class-validator';
import { EquipmentStandard } from '../../equipment-standard/entities/equipment-standard.entity';

@ObjectType()
@Entity({ name: 'equipment' })
export class Equipment extends CBaseEntity {
  @Column({
    type: 'integer',
    name: 'inventary_number',
    unique: EquipmentRules.noInventaryUnique,
    nullable: EquipmentRules.noInventaryNull,
  })
  @Field(() => Int, {
    description: 'Numero de Inventario',
    nullable: EquipmentRules.noInventaryNull,
  })
  @AutoMap()
  noInventary: number;

  @Column({
    type: 'boolean',
    unique: EquipmentRules.originalUnique,
    nullable: EquipmentRules.originalNull,
    default: false,
  })
  @Field(() => Boolean, {
    description: 'Original',
    nullable: EquipmentRules.originalNull,
    defaultValue: true,
  })
  @AutoMap()
  original: boolean;

  @Column({
    type: 'varchar',
    unique: EquipmentRules.vinUnique,
    nullable: EquipmentRules.vinNull,
  })
  @Field(() => String, {
    description: 'VIN',
    nullable: EquipmentRules.vinNull,
  })
  @AutoMap()
  vin?: string;

  @Column({
    type: 'varchar',
    unique: EquipmentRules.tuitionUnique,
    nullable: EquipmentRules.tuitionNull,
  })
  @Field(() => String, {
    description: 'Matricula',
    nullable: EquipmentRules.tuitionNull,
  })
  @AutoMap()
  tuition: string;

  @Column({
    type: 'varchar',
    name: 'serial_number',
    unique: EquipmentRules.sNumberUnique,
    nullable: EquipmentRules.sNumberNull,
  })
  @Field(() => String, {
    description: 'Numero de Serie',
    nullable: EquipmentRules.sNumberNull,
  })
  @AutoMap()
  sNumber: string;

  @Column({
    type: 'integer',
    name: 'fundamental_parameter',
    unique: EquipmentRules.fundamentalUnique,
    nullable: EquipmentRules.fundamentalNull,
  })
  @Field(() => Int, {
    description: 'Parametro Fundamental',
    nullable: EquipmentRules.fundamentalNull,
  })
  @AutoMap()
  fundamental: number;

  @ManyToOne(() => Uom, (u) => u.uomPF, {
    onDelete: 'CASCADE',
    nullable: true,
  })
  @JoinColumn({ name: 'fundamental_parameter-uom_id' })
  @Field(() => Uom, {
    description: 'Unidad de Medida del Parametro Fundamental',
    nullable: true,
  })
  @AutoMap()
  uomPF: Uom;

  @Column({
    type: 'integer',
    name: 'manofactured-year',
    unique: EquipmentRules.yearUnique,
    nullable: EquipmentRules.yearNull,
  })
  @Field(() => Int, {
    description: 'Año de Fabricacion',
    nullable: EquipmentRules.yearNull,
  })
  @AutoMap()
  manofactureYear: number;

  @Column({
    type: 'integer',
    name: 'start-up-year',
    unique: EquipmentRules.yearUnique,
    nullable: EquipmentRules.yearNull,
  })
  @Field(() => Int, {
    description: 'Año de Puesta en Marcha',
    nullable: EquipmentRules.yearNull,
  })
  @AutoMap()
  startUp: number;

  @Column({
    type: 'integer',
    name: 'adquisition-value',
    unique: EquipmentRules.valueUnique,
    nullable: EquipmentRules.valueNull,
  })
  @Field(() => Int, {
    description: 'Valor de adquisicion',
    nullable: EquipmentRules.valueNull,
  })
  @AutoMap()
  adqValue: number;

  @Column({
    type: 'float',
    name: 'net-weigth',
    unique: EquipmentRules.weigthUnique,
    nullable: EquipmentRules.weigthNull,
  })
  @Field(() => Number, {
    description: 'Peso Neto',
    nullable: EquipmentRules.weigthNull,
  })
  @AutoMap()
  weigth?: number;

  @ManyToOne(() => Uom, (u) => u.uomW, {
    onDelete: 'CASCADE',
    nullable: true,
  })
  @JoinColumn({ name: 'net_weigth-uom_id' })
  @Field(() => Uom, {
    description: 'Unidad de Medida del Peso Neto',
    nullable: true,
  })
  @AutoMap()
  uomW?: Uom;

  @Column({
    type: 'integer',
    name: 'usefull-life',
    unique: EquipmentRules.useLifeUnique,
    nullable: EquipmentRules.useLifeNull,
  })
  @Field(() => Int, {
    description: 'Vida Util',
    nullable: EquipmentRules.useLifeNull,
  })
  @AutoMap()
  useLife?: number;

  @Column({
    type: 'float',
    name: 'price',
    unique: EquipmentRules.priceUnique,
    nullable: EquipmentRules.priceNull,
  })
  @Field(() => Number, {
    description: 'Precio',
    nullable: EquipmentRules.priceNull,
  })
  @AutoMap()
  price?: number;

  @Column({
    type: 'float',
    name: 'initial_value',
    unique: EquipmentRules.initialValueUnique,
    nullable: EquipmentRules.initialValueNull,
  })
  @Field(() => Number, {
    description: 'Precio',
    nullable: EquipmentRules.initialValueNull,
  })
  @AutoMap()
  initialValue: number;

  @Column({
    type: 'float',
    name: 'gross-weigth',
    unique: EquipmentRules.weigthUnique,
    nullable: EquipmentRules.weigthNull,
  })
  @Field(() => Number, {
    description: 'Peso Bruto',
    nullable: EquipmentRules.weigthNull,
  })
  @AutoMap()
  weigthG: number;

  @Column({
    type: 'varchar',
    unique: EquipmentRules.observationUnique,
    nullable: EquipmentRules.observationNull,
  })
  @Field(() => String, {
    description: 'Observaciones',
    nullable: EquipmentRules.observationNull,
  })
  @AutoMap()
  observation?: string;

  @Column({
    type: 'varchar',
    unique: EquipmentRules.tankCapacityUnique,
    nullable: EquipmentRules.tankCapacityNull,
  })
  @Field(() => String, {
    description: 'Capacidad del tanque',
    nullable: EquipmentRules.tankCapacityNull,
  })
  @AutoMap()
  tankCapacity?: number;

  @ManyToOne(() => Uom, (u) => u.uomWG, {
    onDelete: 'CASCADE',
    nullable: true,
  })
  @JoinColumn({ name: 'gross_weigth_uom_id' })
  @Field(() => Uom, {
    description: 'Unidad de Medida del Peso Bruto',
    nullable: true,
  })
  @AutoMap()
  uomWG?: Uom;

  @ManyToOne(() => EquipmentClassifier, (b) => b.equipment, {
    onDelete: 'CASCADE',
    nullable: EquipmentRules.classifierNull,
  })
  @JoinColumn({ name: 'equipment_classifier_id' })
  @Field(() => EquipmentClassifier, {
    description: 'Clasificador del equipo',
    nullable: true,
  })
  @AutoMap()
  classifier: EquipmentClassifier;

  @ManyToOne(() => CurrentSituation, (c) => c.equipment, {
    onDelete: 'CASCADE',
    nullable: EquipmentRules.currentNull,
  })
  @JoinColumn({ name: 'current_situation_id' })
  @Field(() => CurrentSituation, {
    description: 'Situacion Actual del Equipo',
    nullable: true,
  })
  @AutoMap()
  currentSituation: CurrentSituation;

  @OneToMany(
    () => CurrentSituationTemp,
    (cst: CurrentSituationTemp) => cst.equipment,
    {
      onDelete: 'CASCADE',
      nullable: true,
    },
  )
  @Field(() => [CurrentSituationTemp], {
    description: 'Situaciones actuales temporales',
    nullable: true,
  })
  @AutoMap()
  currentSituationTemps: CurrentSituationTemp[];

  @ManyToOne(() => TechnicalState, (t) => t.equipment, {
    onDelete: 'CASCADE',
    nullable: EquipmentRules.technicalNull,
  })
  @JoinColumn({ name: 'technical_state_id' })
  @Field(() => TechnicalState, {
    description: 'Estado Tecnico del Equipo',
    nullable: true,
  })
  @AutoMap()
  technicalState: TechnicalState;

  @ManyToOne(() => Province, (p) => p.equipment, {
    onDelete: 'CASCADE',
    nullable: EquipmentRules.provinceNull,
  })
  @JoinColumn({ name: 'province_id' })
  @Field(() => Province, {
    description: 'Provincia del Equipo',
    nullable: true,
  })
  @AutoMap()
  province: Province;

  @OneToMany(() => Depreciation, (d) => d.equipment, {
    cascade: true,
    onDelete: 'CASCADE',
  })
  @Field(() => [Depreciation], {
    description: 'Depreciacion del Equipo',
    nullable: true,
  })
  @AutoMap()
  depreciation?: Depreciation[];

  // One To Many
  @OneToMany(() => EquipmentBattery, (e) => e.equipment, { cascade: true })
  @Field(() => [EquipmentBattery], {
    description: 'Equipment Batteries',
  })
  @AutoMap()
  equipmentBattery: EquipmentBattery[];

  @OneToMany(() => EquipmentEngine, (e) => e.equipment, { cascade: true })
  @Field(() => [EquipmentEngine], {
    description: 'Equipment Engine',
  })
  @AutoMap()
  equipmentEngine: EquipmentEngine[];

  @OneToMany(() => EquipmentWheel, (e) => e.equipment, { cascade: true })
  @Field(() => [EquipmentWheel], {
    description: 'Equipment Wheel',
  })
  @AutoMap()
  equipmentWheel: EquipmentWheel[];

  @ManyToOne(() => LegalPerson, (b) => b.equipments, {
    onDelete: 'CASCADE',
    nullable: true,
  })
  @JoinColumn({ name: 'legal_person_id' })
  @Field(() => LegalPerson, {
    description: 'Entidad',
    nullable: true,
  })
  @AutoMap()
  legalPerson: LegalPerson;

  @Column({ name: 'is_blocked', nullable: true })
  @Field({
    description:
      'El equipo se bloquea automáticamente cuando el valor residual de su depreciación llega a 0. Para desbloquearlo hay que reinsertar nuevamente el valor contable en su depreciación.',
    nullable: true,
  })
  @AutoMap()
  isBlocked: boolean;

  //Bajas
  //isDecommissioned
  @Column({
    type: 'boolean',
    unique: EquipmentRules.isDecommissionedUnique,
    nullable: EquipmentRules.isDecommissionedNull,
    default: EquipmentRules.isDecommissionedDefaultValue,
  })
  @Field(() => Boolean, {
    description: EquipmentRules.isDecommissionedDescription,
    nullable: EquipmentRules.isDecommissionedNull,
  })
  @AutoMap()
  isDecommissioned: boolean; //para saber si el equipo es baja o no

  //downgradeDate
  @Column({
    type: 'varchar',
    unique: EquipmentRules.downgradeDateUnique,
    nullable: EquipmentRules.downgradeDateNull,
  })
  @Field(() => String, {
    description: EquipmentRules.downgradeDateDescription,
    nullable: EquipmentRules.downgradeDateNull,
  })
  @AutoMap()
  downgradeDate: string; //fecha en que fue dado en baja

  //downgradeType
  @Column({
    type: 'varchar',
    unique: EquipmentRules.downgradeTypeUnique,
    nullable: EquipmentRules.downgradeTypeNull,
  })
  @Field(() => String, {
    description: EquipmentRules.downgradeTypeDescription,
    nullable: EquipmentRules.downgradeTypeNull,
  })
  @AutoMap()
  downgradeType: string; //tipo de baja que se le dió

  @Column({ type: 'text', array: true, nullable: true })
  @Field(() => [String], { nullable: true })
  @IsOptional()
  @AutoMap()
  documentIds?: string[];

  @ManyToMany(() => EquipmentStandard, (es) => es.equipments)
  @JoinTable({
    name: 'equipment_equipment_standard',
    joinColumn: { name: 'equipment_id', referencedColumnName: 'id' },
    inverseJoinColumn: {
      name: 'equipment_standard_id',
      referencedColumnName: 'id',
    },
  })
  @Field(() => EquipmentStandard, { nullable: true })
  equipmentStandards: EquipmentStandard[];
}
