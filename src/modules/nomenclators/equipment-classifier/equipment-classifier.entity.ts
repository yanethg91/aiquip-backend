import { Field, ID, ObjectType } from '@nestjs/graphql';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Country } from '../country/country.entity';
import { Brand } from '../brand/brand.entity';
import { Model } from '../model/model.entity';
import { EquipmentType } from '../equipment-type/equipment-type.entity';
import { MachineryType } from '../machinery-type/machinery-type.entity';

@ObjectType('EquipmentClassifier')
@Entity({ name: 'equipment_classifiers' })
export class EquipmentClassifier {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  code: string;

  @ManyToOne(() => Country, { nullable: true })
  @JoinColumn({ name: 'countryId' })
  @Field(() => Country, { nullable: true })
  country: Country;

  @ManyToOne(() => Brand, { nullable: true })
  @JoinColumn({ name: 'brandId' })
  @Field(() => Brand, { nullable: true })
  brand: Brand;

  @ManyToOne(() => Model, { nullable: true })
  @JoinColumn({ name: 'modelId' })
  @Field(() => Model, { nullable: true })
  model: Model;

  @ManyToOne(() => EquipmentType, { nullable: true })
  @JoinColumn({ name: 'equipmentTypeId' })
  @Field(() => EquipmentType, { nullable: true })
  equipmentType: EquipmentType;

  @ManyToOne(() => MachineryType, { nullable: true })
  @JoinColumn({ name: 'machineryTypeId' })
  @Field(() => MachineryType, { nullable: true })
  machineryType: MachineryType;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  serial: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  tuition: string;

  @Column('boolean', { nullable: true })
  @Field(() => Boolean, { nullable: true })
  c32: boolean;

  @Column('boolean', { nullable: true })
  @Field(() => Boolean, { nullable: true })
  rutePaper: boolean;

  @Column('boolean', { nullable: true })
  @Field(() => Boolean, { nullable: true })
  simpleRutePaper: boolean;
}
