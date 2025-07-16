import { AutoMap } from '@automapper/classes';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import {
  Column,
  Entity,
  Index,
  JoinColumn,
  OneToMany,
  OneToOne,
} from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { Uom } from '../../../ai-quip/uom/entities/uom.entity';
import { UomTypeRules } from '../../../config/rules/uom-type.rules';

@ObjectType()
@Entity({ name: 'uom-type' })
export class UomType extends CBaseEntity {
  @Field(() => Uom, {
    nullable: UomTypeRules.defaultUomNullable,
    description: 'Base unit measurement',
  })
  @JoinColumn({ name: 'default_uom' }) // One to one relationships needs one of this
  @OneToOne(() => Uom, {
    nullable: UomTypeRules.defaultUomNullable,
    cascade: true,
  })
  @AutoMap()
  defaultUom?: Uom;

  @Field(() => String, {
    description: 'UOM System name column',
    nullable: UomTypeRules.nameNullable,
  })
  @Index()
  @Column({
    length: UomTypeRules.nameLength,
    nullable: UomTypeRules.nameNullable,
    type: 'varchar',
  })
  @AutoMap()
  name: string;

  @Field(() => String, {
    description: 'UOM System description column',
    nullable: UomTypeRules.descriptionNullable,
  })
  @Column({
    length: UomTypeRules.descriptionLength,
    nullable: UomTypeRules.descriptionNullable,
  })
  @AutoMap()
  description: string;

  @Field(() => Int, {
    description: 'Dimension Length',
    nullable: UomTypeRules.dimensionNullable,
    defaultValue: UomTypeRules.dimensionDefaultValue,
  })
  @Column({
    type: 'integer',
    nullable: UomTypeRules.dimensionNullable,
    default: UomTypeRules.dimensionDefaultValue,
    name: 'dimension_length',
  })
  @AutoMap()
  dimensionLength?: number;

  @Field(() => Int, {
    description: 'Dimension Mass',
    nullable: UomTypeRules.dimensionNullable,
    defaultValue: UomTypeRules.dimensionDefaultValue,
  })
  @Column({
    type: 'integer',
    nullable: UomTypeRules.dimensionNullable,
    default: UomTypeRules.dimensionDefaultValue,
    name: 'dimension_mass',
  })
  @AutoMap()
  dimensionMass?: number;

  @Field(() => Int, {
    description: 'Dimension Time',
    nullable: UomTypeRules.dimensionNullable,
    defaultValue: UomTypeRules.dimensionDefaultValue,
  })
  @Column({
    type: 'integer',
    nullable: UomTypeRules.dimensionNullable,
    default: UomTypeRules.dimensionDefaultValue,
    name: 'dimension_time',
  })
  @AutoMap()
  dimensionTime?: number;

  @Field(() => Int, {
    nullable: UomTypeRules.dimensionNullable,
    description: 'Dimension Electric Current',
    defaultValue: UomTypeRules.dimensionDefaultValue,
  })
  @Column({
    type: 'integer',
    nullable: UomTypeRules.dimensionNullable,
    default: UomTypeRules.dimensionDefaultValue,
    name: 'dimension_electric_current',
  })
  @AutoMap()
  dimensionElectricCurrent?: number;

  @Field(() => Int, {
    description: 'Dimension Thermodinamic Temperature',
    nullable: UomTypeRules.dimensionNullable,
    defaultValue: UomTypeRules.dimensionDefaultValue,
  })
  @Column({
    type: 'integer',
    nullable: UomTypeRules.dimensionNullable,
    default: UomTypeRules.dimensionDefaultValue,
    name: 'dimension_thermodynamic_temperature',
  })
  @AutoMap()
  dimensionThermodynamicTemperature: number;

  @Field(() => Int, {
    description: 'Dimension Amount Of Sustance',
    nullable: UomTypeRules.dimensionNullable,
    defaultValue: UomTypeRules.dimensionDefaultValue,
  })
  @Column({
    type: 'integer',
    nullable: UomTypeRules.dimensionNullable,
    default: UomTypeRules.dimensionDefaultValue,
    name: 'dimension_amount_of_substance',
  })
  @AutoMap()
  dimensionAmountOfSubstance?: number;

  @Field(() => Int, {
    description: 'Dimension Luminous Intensity',
    nullable: UomTypeRules.dimensionNullable,
    defaultValue: UomTypeRules.dimensionDefaultValue,
  })
  @Column({
    type: 'integer',
    nullable: UomTypeRules.dimensionNullable,
    default: UomTypeRules.dimensionDefaultValue,
    name: 'dimension_luminous_intensity',
  })
  @AutoMap()
  dimensionLuminousIntensity: number;

  @OneToMany(() => Uom, (u) => u.uomType, {
    cascade: true,
    nullable: true,
  })
  @Field(() => [Uom], { nullable: true })
  @AutoMap()
  uuom: Uom[];
}
