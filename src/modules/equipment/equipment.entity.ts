import { Field, ID, ObjectType } from '@nestjs/graphql';
import { Column, Entity, JoinColumn, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Uom } from '../uom/uom.entity';
import { CurrentSituation } from '../nomenclators/current-situation/current-situation.entity';
import { TechnicalState } from '../nomenclators/technical-state/technical-state.entity';
import { Province } from '../nomenclators/province/province.entity';
import { EquipmentClassifier } from '../nomenclators/equipment-classifier/equipment-classifier.entity';
import { LegalPerson } from '../legal-person/legal-person.entity';
import { EquipmentEngine } from './equipment-engine.entity';
import { EquipmentBattery } from './equipment-battery.entity';
import { EquipmentWheel } from './equipment-wheel.entity';
import { Depreciation } from '../depreciation/depreciation.entity';

@ObjectType('Equipment')
@Entity({ name: 'equipments' })
export class Equipment {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  noInventary: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  serial: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  tuition: string;

  @ManyToOne(() => EquipmentClassifier, { nullable: true })
  @JoinColumn({ name: 'classifierId' })
  @Field(() => EquipmentClassifier, { nullable: true })
  classifier: EquipmentClassifier;

  @Column('boolean', { nullable: true })
  @Field(() => Boolean, { nullable: true })
  original: boolean;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  vin: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  sNumber: string;

  @Column('integer', { nullable: true })
  @Field(() => Number, { nullable: true })
  fundamental: number;

  @ManyToOne(() => Uom, { nullable: true })
  @JoinColumn({ name: 'uomPFId' })
  @Field(() => Uom, { nullable: true })
  uomPF: Uom;

  @Column('integer', { nullable: true })
  @Field(() => Number, { nullable: true })
  manofactureYear: number;

  @Column('integer', { nullable: true })
  @Field(() => Number, { nullable: true })
  startUp: number;

  @Column('decimal', { precision: 18, scale: 2, nullable: true })
  @Field(() => Number, { nullable: true })
  adqValue: number;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  weigth: number;

  @ManyToOne(() => Uom, { nullable: true })
  @JoinColumn({ name: 'uomWId' })
  @Field(() => Uom, { nullable: true })
  uomW: Uom;

  @Column('integer', { nullable: true })
  @Field(() => Number, { nullable: true })
  useLife: number;

  @Column('decimal', { precision: 18, scale: 2, nullable: true })
  @Field(() => Number, { nullable: true })
  price: number;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  weigthG: number;

  @ManyToOne(() => Uom, { nullable: true })
  @JoinColumn({ name: 'uomWGId' })
  @Field(() => Uom, { nullable: true })
  uomWG: Uom;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  observation: string;

  @Column('boolean', { nullable: true })
  @Field(() => Boolean, { nullable: true })
  isBlocked: boolean;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  tankCapacity: string;

  @ManyToOne(() => CurrentSituation, { nullable: true })
  @JoinColumn({ name: 'currentSituationId' })
  @Field(() => CurrentSituation, { nullable: true })
  currentSituation: CurrentSituation;

  @ManyToOne(() => TechnicalState, { nullable: true })
  @JoinColumn({ name: 'technicalStateId' })
  @Field(() => TechnicalState, { nullable: true })
  technicalState: TechnicalState;

  @ManyToOne(() => Province, { nullable: true })
  @JoinColumn({ name: 'provinceId' })
  @Field(() => Province, { nullable: true })
  province: Province;

  @ManyToOne(() => LegalPerson, { nullable: true })
  @JoinColumn({ name: 'legalPersonId' })
  @Field(() => LegalPerson, { nullable: true })
  legalPerson: LegalPerson;

  @OneToMany(() => EquipmentEngine, (engine) => engine.equipment)
  @Field(() => [EquipmentEngine], { nullable: 'itemsAndList' })
  equipmentEngine: EquipmentEngine[];

  @OneToMany(() => EquipmentBattery, (battery) => battery.equipment)
  @Field(() => [EquipmentBattery], { nullable: 'itemsAndList' })
  equipmentBattery: EquipmentBattery[];

  @OneToMany(() => EquipmentWheel, (wheel) => wheel.equipment)
  @Field(() => [EquipmentWheel], { nullable: 'itemsAndList' })
  equipmentWheel: EquipmentWheel[];

  @OneToOne(() => Depreciation, { nullable: true })
  @JoinColumn({ name: 'depreciationId' })
  @Field(() => Depreciation, { nullable: true })
  depreciation: Depreciation;

  @Column('boolean', { nullable: true })
  @Field(() => Boolean, { nullable: true })
  isDecommissioned: boolean;

  /** Alias usado por getEquipmentById en el contrato del frontend. */
  @Column('boolean', { nullable: true })
  @Field(() => Boolean, { nullable: true })
  sDecommissioned: boolean;

  @Column('datetime', { nullable: true })
  @Field(() => Date, { nullable: true })
  downgradeDate: Date;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  downgradeType: string;

  @Column('json', { nullable: true })
  @Field(() => [String], { nullable: 'itemsAndList' })
  documentIds: string[];

  // ---- Campos del contrato antiguo / reportes (RF-INF-01) ----
  @Column('decimal', { precision: 18, scale: 2, nullable: true })
  @Field(() => Number, { nullable: true })
  initialValue: number;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  brandModelE: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  sNumberE: string;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  power: number;

  @ManyToOne(() => Uom, { nullable: true })
  @JoinColumn({ name: 'powerUomId' })
  @Field(() => Uom, { nullable: true })
  powerUom: Uom;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  extent: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  rin: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  quantityT: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  voltage: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  amperage: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  quantityB: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  equipmentType: string;

  // Normas asociadas (equipos vinculados a una norma de rendimiento)
  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  equipmentCode: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  equipmentBrand: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  equipmentModel: string;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  hourlyPerformanceStandardM2: number;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  hourlyPerformanceStandardX: number;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  hourlyTimeStandardM2: number;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  hourlyTimeStandardX: number;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  indexKm: number;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  indexM2: number;
}
