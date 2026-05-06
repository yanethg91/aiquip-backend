import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { Field, Float, ObjectType } from '@nestjs/graphql';
import { Equipment } from '../../../ai-quip/equipment/entities/equipment.entity';
import { UomSystem } from '../../../ai-quip/uom-system/entities/uom-system.entity';
import { UomType } from '../../../ai-quip/uom-type/entities/uom-type.entity';
import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { UomRules } from '../../../config/rules/uom.rules';
import { Model126254 } from '../../model-126254/entities/model-126254.entity';
import { EquipmentStandard } from 'src/ai-quip/equipment-standard/entities/equipment-standard.entity';

@ObjectType()
@Entity({ name: 'uom' })
export class Uom extends CBaseEntity {
  @ManyToOne(() => UomType, (z) => z.uuom, {
    nullable: UomRules.uomTypeNullable,
  })
  @JoinColumn({ name: 'uom_type' })
  @Field(() => UomType, { nullable: UomRules.uomTypeNullable })
  @AutoMap()
  uomType: UomType;

  @ManyToOne(() => UomSystem, (u) => u.uuom, {
    onDelete: 'CASCADE',
    nullable: UomRules.uomSystemNullable,
  })
  @JoinColumn({ name: 'uom_system' })
  @Field(() => UomSystem, { nullable: UomRules.uomSystemNullable })
  @AutoMap()
  uomSystem: UomSystem;

  @Field(() => String, {
    description: 'UOM name column',
    nullable: UomRules.nameNullable,
  })
  @Index()
  @Column({
    type: 'varchar',
    unique: UomRules.nameUnique,
    length: UomRules.nameLength,
    nullable: UomRules.nameNullable,
  })
  @AutoMap()
  name: string;

  @Field(() => String, {
    description: 'UOM symbol column',
    nullable: UomRules.symbolNullable,
  })
  @Index()
  @Column({
    type: 'varchar',
    length: UomRules.symbolLength,
    unique: UomRules.symbolUnique,
    nullable: UomRules.symbolNullable,
  })
  @AutoMap()
  symbol: string;

  @Field(() => String, {
    description: 'UOM description',
    nullable: UomRules.descriptionNullable,
  })
  @Column({
    type: 'varchar',
    length: UomRules.descriptionLength,
    nullable: UomRules.descriptionNullable,
  })
  @AutoMap()
  description: string;

  @Field(() => Uom, {
    nullable: UomRules.uomLengthNullable,
    description: 'uom_length',
  })
  @JoinColumn({ name: 'uom_length' })
  @ManyToOne(() => Uom, (u) => u.id, {
    nullable: UomRules.uomLengthNullable,
  })
  @AutoMap()
  uomLength: Uom;

  @OneToMany(() => Uom, (rs) => rs.uomLength, {
    lazy: UomRules.uomLengthNullable,
  })
  @Field(() => [Uom], { nullable: UomRules.uomLengthNullable })
  @AutoMap()
  uomLengths?: Uom[];

  @Field(() => Uom, {
    nullable: UomRules.uomMassNullable,
    description: 'uom_mass',
  })
  @JoinColumn({ name: 'uom_mass' })
  @ManyToOne(() => Uom, (u) => u.id, {
    nullable: UomRules.uomMassNullable,
  })
  @AutoMap()
  uomMass?: Uom;

  @OneToMany(() => Uom, (rs) => rs.uomMass, { lazy: true })
  @Field(() => [Uom], { nullable: UomRules.uomMassNullable })
  @AutoMap()
  uomMasss?: Uom[];

  @Field(() => Uom, {
    nullable: UomRules.uomTimeNullable,
    description: 'uom_time',
  })
  @JoinColumn({ name: 'uom_time' })
  @ManyToOne(() => Uom, (u) => u.id, {
    nullable: UomRules.uomTimeNullable,
  })
  @AutoMap()
  uomTime: Uom;

  @OneToMany(() => Uom, (rs) => rs.uomTime, { lazy: true })
  @Field(() => [Uom], { nullable: UomRules.uomTimeNullable })
  @AutoMap()
  uomTimes?: Uom[];

  @Field(() => Uom, {
    nullable: UomRules.uomElectricCurrentNullable,
    description: 'uom_electric_current',
  })
  @JoinColumn({ name: 'uom_electric_current' })
  @ManyToOne(() => Uom, (u) => u.id, {
    nullable: UomRules.uomElectricCurrentNullable,
  })
  @AutoMap()
  uomElectricCurrent: Uom;

  @OneToMany(() => Uom, (rs) => rs.uomElectricCurrent, { lazy: true })
  @Field(() => [Uom], { nullable: UomRules.uomElectricCurrentNullable })
  @AutoMap()
  uomElectricCurrents?: Uom[];

  @Field(() => Uom, {
    nullable: UomRules.uomThermodynamicTemperatureNullable,
    description: 'uom_thermodinamic_temperature',
  })
  @JoinColumn({ name: 'uom_thermodinamic_temperature' })
  @ManyToOne(() => Uom, (u) => u.id, {
    nullable: UomRules.uomThermodynamicTemperatureNullable,
  })
  @AutoMap()
  uomThermodynamicTemperature: Uom;

  @OneToMany(() => Uom, (rs) => rs.uomThermodynamicTemperature, { lazy: true })
  @Field(() => [Uom], {
    nullable: UomRules.uomThermodynamicTemperatureNullable,
  })
  @AutoMap()
  uomThermodynamicTemperatures?: Uom[];

  @Field(() => Uom, {
    nullable: UomRules.uomAmountOfSubstanceNullable,
    description: 'uom_amount_of_sustance',
  })
  @JoinColumn({ name: 'uom_amount_of_sustance' })
  @ManyToOne(() => Uom, (u) => u.id, {
    nullable: UomRules.uomAmountOfSubstanceNullable,
  })
  @AutoMap()
  uomAmountOfSubstance: Uom;

  @OneToMany(() => Uom, (rs) => rs.uomAmountOfSubstance, { lazy: true })
  @Field(() => [Uom], { nullable: UomRules.uomAmountOfSubstanceNullable })
  @AutoMap()
  uomAmountOfSubstances?: Uom[];

  @Field(() => Uom, {
    nullable: UomRules.uomLuminousIntensityNullable,
    description: 'uom_luminouse_intensity',
  })
  @ManyToOne(() => Uom, (u) => u.id, {
    nullable: UomRules.uomLuminousIntensityNullable,
  })
  @JoinColumn({ name: 'uom_luminouse_intensity' })
  @AutoMap()
  uomLuminousIntensity: Uom;

  @OneToMany(() => Uom, (rs) => rs.uomLuminousIntensity, { lazy: true })
  @Field(() => [Uom], { nullable: UomRules.uomLuminousIntensityNullable })
  @AutoMap()
  uomLuminousIntensitys?: Uom[];

  @Field(() => Float, {
    description: 'factor_from_base',
    defaultValue: UomRules.factorFromBaseDefaultValue,
    nullable: UomRules.factorFromBaseNullable,
  })
  @Column({
    type: 'double precision',
    nullable: UomRules.factorFromBaseNullable,
    default: UomRules.factorFromBaseDefaultValue,
    name: 'factor_from_base',
  })
  @AutoMap()
  factorFromBase: number;

  @Field(() => Float, {
    description: 'Constant from base',
    defaultValue: UomRules.constantFromBaseDefaultValue,
    nullable: UomRules.constantFromBaseNullable,
  })
  @Column({
    type: 'double precision',
    nullable: UomRules.constantFromBaseNullable,
    default: UomRules.constantFromBaseDefaultValue,
    name: 'constant_from_base',
  })
  @AutoMap()
  constantFromBase: number;

  @Field(() => Float, {
    description: 'Factor to base',
    defaultValue: UomRules.factorToBaseDefaultValue,
    nullable: UomRules.factorToBaseNullable,
  })
  @Column({
    type: 'double precision',
    nullable: UomRules.factorToBaseNullable,
    default: UomRules.factorToBaseDefaultValue,
    name: 'factor_to_base',
  })
  @AutoMap()
  factorToBase: number;

  @Field(() => Float, {
    description: 'Constant to base',
    defaultValue: UomRules.constantToBaseDefaultValue,
    nullable: UomRules.constantToBaseBaseNullable,
  })
  @Column({
    type: 'double precision',
    nullable: UomRules.constantToBaseBaseNullable,
    default: UomRules.constantToBaseDefaultValue,
    name: 'constant_to_base',
  })
  @AutoMap()
  constantToBase: number;

  @OneToMany(() => Equipment, (e) => e.uomWG, { lazy: true })
  @Field(() => [Equipment], { nullable: true })
  @AutoMap()
  uomWG?: Equipment[];

  @OneToMany(() => Equipment, (e) => e.uomW, { lazy: true })
  @Field(() => [Equipment], { nullable: true })
  @AutoMap()
  uomW?: Equipment[];

  @OneToMany(() => Equipment, (e) => e.uomPF, { lazy: true })
  @Field(() => [Equipment], { nullable: true })
  @AutoMap()
  uomPF?: Equipment[];

  @OneToMany(() => Model126254, (m) => m.uom, { lazy: true })
  @Field(() => [Model126254], { nullable: true })
  @AutoMap()
  um: Model126254[];

  @OneToMany(() => EquipmentStandard, (e) => e.uom, { lazy: true })
  @Field(() => [EquipmentStandard], { nullable: true })
  @AutoMap()
  equipmentStandards: EquipmentStandard[];
}
