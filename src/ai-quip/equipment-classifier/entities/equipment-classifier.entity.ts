import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Brand } from 'src/ai-quip/brand/entities/brand.entity';
import { Country } from 'src/ai-quip/country/entities/country.entity';
import { EquipmentType } from 'src/ai-quip/equipment-type/entities/equipment-type.entity';
import { Equipment } from 'src/ai-quip/equipment/entities/equipment.entity';
import { MachineryType } from 'src/ai-quip/machinery-type/entities/machinery-type.entity';
import { Model } from 'src/ai-quip/model/entities/model.entity';
import { Province } from 'src/ai-quip/province/entities/province.entity';
import { EquipmentClassifierRules } from 'src/config/rules/equipment-classifier.rules';
import { Entity, Column, JoinColumn, ManyToOne, OneToMany } from 'typeorm';

@ObjectType()
@Entity({ name: 'equipment-classifier' })
export class EquipmentClassifier extends CBaseEntity {
  @Column({
    type: 'integer',
    unique: EquipmentClassifierRules.codeUnique,
    nullable: EquipmentClassifierRules.codeNull,
  })
  @Field(() => Int, {
    description: 'Codigo del clasificador',
    nullable: EquipmentClassifierRules.codeNull,
  })
  @AutoMap()
  code: number;

  @Column({
    type: 'boolean',
    default: false,
  })
  @Field({
    description: 'Tiene Numero de Serie',
  })
  @AutoMap()
  serial: boolean;

  @Column({
    type: 'boolean',
    default: false,
  })
  @Field({
    description: 'Tiene Matricula',
  })
  @AutoMap()
  tuition: boolean;

  @Column({
    type: 'boolean',
    default: false,
  })
  @Field({
    description: ' Tiene C-32',
  })
  @AutoMap()
  c32: boolean;

  @Column({
    type: 'boolean',
    default: false,
    name: 'rute_paper',
  })
  @Field({
    description: 'Tiene hoja de ruta',
  })
  @AutoMap()
  rutePaper: boolean;

  @Column({
    type: 'boolean',
    default: false,
    name: 'simple_rute_paper',
  })
  @Field({
    description: 'Hoja de Ruta Simmple',
    nullable: EquipmentClassifierRules.codeNull,
  })
  @AutoMap()
  simpleRutePaper: boolean;

  @ManyToOne(() => Country, (c) => c.classifier, {
    onDelete: 'CASCADE',
    nullable: false,
  })
  @JoinColumn({ name: 'country_id' })
  @Field(() => Country, { description: 'País', nullable: false })
  @AutoMap()
  country: Country;

  @ManyToOne(() => EquipmentType, (e) => e.classifier, {
    onDelete: 'CASCADE',
    nullable: false,
  })
  @JoinColumn({ name: 'equipment_type_id' })
  @Field(() => EquipmentType, {
    description: 'Tipo de Equipo',
    nullable: false,
  })
  @AutoMap()
  equipmentType: EquipmentType;

  @ManyToOne(() => MachineryType, (m) => m.classifier, {
    onDelete: 'CASCADE',
    nullable: false,
  })
  @JoinColumn({ name: 'machinary_type_id' })
  @Field(() => MachineryType, {
    description: 'Tipo de Maquinaria',
    nullable: false,
  })
  @AutoMap()
  machinaryType: MachineryType;

  @ManyToOne(() => Brand, (b) => b.classifier, {
    onDelete: 'CASCADE',
    nullable: false,
  })
  @JoinColumn({ name: 'brand_id' })
  @Field(() => Brand, {
    description: 'Marca',
    nullable: false,
  })
  @AutoMap()
  brand: Brand;

  @ManyToOne(() => Model, (m) => m.classifier, {
    onDelete: 'CASCADE',
    nullable: false,
  })
  @JoinColumn({ name: 'model_id' })
  @Field(() => Model, {
    description: 'Modelo',
    nullable: false,
  })
  @AutoMap()
  model: Model;

  @OneToMany(() => Equipment, (e) => e.classifier, { cascade: true })
  @Field(() => [Equipment], { nullable: true })
  @AutoMap()
  equipment: Equipment[];
}
