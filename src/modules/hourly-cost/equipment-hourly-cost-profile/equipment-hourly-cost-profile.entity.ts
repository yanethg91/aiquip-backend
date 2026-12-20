import { Field, ID, InputType, ObjectType, registerEnumType } from '@nestjs/graphql';
import { Column, Entity, Index, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

export enum PartidaOrigen {
  AUTO = 'AUTO',
  MANUAL = 'MANUAL',
  CALC = 'CALC',
  MIX = 'MIX',
}

export enum PartidaGrupo {
  G1 = 1,
  G2 = 2,
  G3 = 3,
  G4 = 4,
  G5 = 5,
  G6 = 6,
}

registerEnumType(PartidaOrigen, { name: 'PartidaOrigen' });
registerEnumType(PartidaGrupo, { name: 'PartidaGrupo' });

/**
 * Partida del cálculo PRECONS II (RF-EXP-17). Los grupos siguen el modelo oficial:
 * 1 Posesión, 2 Operación, 3 Mantenimiento, 4 Conceptos especiales,
 * 5 Mano de obra, 6 Resultado (tarifa).
 */
@ObjectType('EquipmentHourlyCostProfilePartida')
@Entity({ name: 'hourly_cost_partidas' })
export class EquipmentHourlyCostProfilePartida {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @ManyToOne(() => EquipmentHourlyCostProfile, (p) => p.partidas, { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'profileId' })
  @Field(() => EquipmentHourlyCostProfile, { nullable: true })
  profile: any;

  @Column('integer', { nullable: true })
  @Field(() => Number, { nullable: true })
  grupo: number;

  @Column('integer', { nullable: true })
  @Field(() => Number, { nullable: true })
  numero: number;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  nombre: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  formula: string;

  @Column('simple-enum', { enum: PartidaOrigen, nullable: true })
  @Field(() => PartidaOrigen, { nullable: true })
  origen: PartidaOrigen;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  valorDato1: number;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  valorDato2: number;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  valorCalculado: number;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  importeHora: number;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  referenciaNomencladorId: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  reglaAplicadaId: string;

  @Column('integer', { nullable: true })
  @Field(() => Number, { nullable: true })
  orden: number;

  @Column('boolean', { nullable: true })
  @Field(() => Boolean, { nullable: true })
  visible: boolean;

  @Column('boolean', { nullable: true })
  @Field(() => Boolean, { nullable: true })
  editable: boolean;
}

/**
 * Perfil de tarifa horaria por equipo (RF-EXP-17) con los quince conceptos
 * del modelo oficial y sus variantes (con/sin operador, con/sin combustible).
 */
@ObjectType('EquipmentHourlyCostProfile')
@Entity({ name: 'equipment_hourly_cost_profiles' })
@Index(['code'], { unique: false })
export class EquipmentHourlyCostProfile {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  code: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  name: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  equipmentType: string;

  @Column('integer', { nullable: true })
  @Field(() => Number, { nullable: true })
  annualHours: number;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  laborCostPerHour: number;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  socialChargeCostPerHour: number;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  taxCostPerHour: number;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  repairCostPerHour: number;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  fuelCostPerHour: number;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  oilCostPerHour: number;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  greaseCostPerHour: number;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  depreciationCostPerHour: number;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  capitalCostPerHour: number;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  profitPerHour: number;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  totalHourlyRate: number;

  @Column('datetime', { nullable: true })
  @Field(() => Date, { nullable: true })
  effectiveDate: Date;

  @Column('boolean', { nullable: true })
  @Field(() => Boolean, { nullable: true })
  isActive: boolean;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  powerKw: number;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  powerHp: number;

  @Column('decimal', { precision: 18, scale: 2, nullable: true })
  @Field(() => Number, { nullable: true })
  price: number;

  @OneToMany(() => EquipmentHourlyCostProfilePartida, (p) => p.profile)
  @Field(() => [EquipmentHourlyCostProfilePartida], { nullable: 'items' })
  partidas: EquipmentHourlyCostProfilePartida[];
}

@ObjectType('NomencladorRef')
export class NomencladorRef {
  @Field(() => ID, { nullable: true })
  id?: string;

  @Field(() => String, { nullable: true })
  nombre?: string;

  @Field(() => String, { nullable: true })
  tipo?: string;

  @Field(() => Number, { nullable: true })
  consumoHora?: number;

  @Field(() => Number, { nullable: true })
  precioUnitario?: number;

  @Field(() => String, { nullable: true })
  unidadMedida?: string;
}

@ObjectType('NomencladorRange')
export class NomencladorRange {
  @Field(() => Number, { nullable: true })
  minPower?: number;

  @Field(() => Number, { nullable: true })
  maxPower?: number;

  @Field(() => Number, { nullable: true })
  consumptionPerHour?: number;

  @Field(() => Number, { nullable: true })
  pricePerUnit?: number;

  @Field(() => String, { nullable: true })
  uom?: string;
}

/** Resultado de la consulta de nomencladores de consumo por tipo de equipo. */
@ObjectType('NomencladorConsumo')
export class NomencladorConsumo {
  @Field(() => ID, { nullable: true })
  id?: string;

  @Field(() => String, { nullable: true })
  nombre?: string;

  @Field(() => String, { nullable: true })
  tipo?: string;

  @Field(() => Number, { nullable: true })
  consumoHora?: number;

  @Field(() => Number, { nullable: true })
  precioUnitario?: number;

  @Field(() => String, { nullable: true })
  unidadMedida?: string;

  @Field(() => String, { nullable: true })
  equipmentType?: string;

  @Field(() => [NomencladorRange], { nullable: 'itemsAndList' })
  ranges?: NomencladorRange[];
}

@ObjectType('PartidaCalculationResult')
export class PartidaCalculationResult {
  @Field(() => Number, { nullable: true })
  grupo?: number;

  @Field(() => Number)
  numero: number;

  @Field(() => String)
  nombre: string;

  @Field(() => String)
  formula: string;

  @Field(() => String, { nullable: true })
  origen?: string;

  @Field(() => Number, { nullable: true })
  valorDato1?: number;

  @Field(() => Number, { nullable: true })
  valorDato2?: number;

  @Field(() => Number)
  importeHora: number;

  @Field(() => Boolean)
  editable: boolean;

  @Field(() => NomencladorRef, { nullable: true })
  nomencladorRef?: NomencladorRef;
}

@ObjectType('SubtotalesType')
export class SubtotalesType {
  @Field(() => Number)
  posesion: number;

  @Field(() => Number)
  operacion: number;

  @Field(() => Number)
  mantenimiento: number;

  @Field(() => Number)
  especial: number;

  @Field(() => Number)
  manoDeObra: number;

  @Field(() => Number)
  costoDirecto: number;

  @Field(() => Number)
  gastosIndirectos: number;

  @Field(() => Number)
  utilidad: number;

  @Field(() => Number)
  costoParada: number;
}

@ObjectType('HourlyRateCalculationDetail')
export class HourlyRateCalculationDetail {
  @Field(() => String)
  concept: string;

  @Field(() => Number)
  value: number;

  @Field(() => String)
  formula: string;
}

@ObjectType('HourlyRateCalculationResult')
export class HourlyRateCalculationResult {
  @Field(() => Number)
  laborCostPerHour: number;

  @Field(() => Number)
  socialChargeCostPerHour: number;

  @Field(() => Number)
  taxCostPerHour: number;

  @Field(() => Number)
  repairCostPerHour: number;

  @Field(() => Number)
  fuelCostPerHour: number;

  @Field(() => Number)
  oilCostPerHour: number;

  @Field(() => Number)
  greaseCostPerHour: number;

  @Field(() => Number)
  depreciationCostPerHour: number;

  @Field(() => Number)
  capitalCostPerHour: number;

  @Field(() => Number)
  profitPerHour: number;

  @Field(() => Number)
  totalHourlyRate: number;

  @Field(() => [HourlyRateCalculationDetail])
  calculationDetails: HourlyRateCalculationDetail[];

  @Field(() => [PartidaCalculationResult])
  partidas: PartidaCalculationResult[];

  @Field(() => SubtotalesType)
  subtotales: SubtotalesType;
}

@InputType()
export class ManualOverrideInput {
  @Field(() => Number)
  partidaNumero: number;

  @Field(() => Number, { nullable: true })
  valorDato1?: number;

  @Field(() => Number, { nullable: true })
  valorDato2?: number;
}

@InputType('HourlyRateCalculationInput')
export class HourlyRateCalculationInput {
  @Field(() => ID)
  equipmentId: string;

  @Field(() => String, { nullable: true })
  period?: string;

  @Field(() => Number)
  annualHours: number;

  @Field(() => Number, { nullable: true })
  availabilityFactor?: number;

  @Field(() => Number, { nullable: true })
  utilizationFactor?: number;

  @Field(() => Number, { nullable: true })
  laborCostPerHour?: number;

  @Field(() => String, { nullable: true })
  laborCostRuleId?: string;

  @Field(() => Number, { nullable: true })
  socialChargeCostPerHour?: number;

  @Field(() => String, { nullable: true })
  socialChargeRuleId?: string;

  @Field(() => Number, { nullable: true })
  taxCostPerHour?: number;

  @Field(() => String, { nullable: true })
  taxRuleId?: string;

  @Field(() => Number, { nullable: true })
  repairCostPerHour?: number;

  @Field(() => String, { nullable: true })
  repairRuleId?: string;

  @Field(() => Number, { nullable: true })
  fuelCostPerHour?: number;

  @Field(() => String, { nullable: true })
  fuelCostRuleId?: string;

  @Field(() => Number, { nullable: true })
  oilCostPerHour?: number;

  @Field(() => String, { nullable: true })
  oilCostRuleId?: string;

  @Field(() => Number, { nullable: true })
  greaseCostPerHour?: number;

  @Field(() => String, { nullable: true })
  greaseCostRuleId?: string;

  @Field(() => Number, { nullable: true })
  depreciationCostPerHour?: number;

  @Field(() => String, { nullable: true })
  depreciationRuleId?: string;

  @Field(() => Number, { nullable: true })
  capitalCostPerHour?: number;

  @Field(() => String, { nullable: true })
  capitalCostRuleId?: string;

  @Field(() => Number, { nullable: true })
  profitPerHour?: number;

  @Field(() => String, { nullable: true })
  profitRuleId?: string;

  @Field(() => Number, { nullable: true })
  equipmentValue?: number;

  @Field(() => [ManualOverrideInput], { nullable: 'itemsAndList' })
  manualOverrides?: ManualOverrideInput[];
}
