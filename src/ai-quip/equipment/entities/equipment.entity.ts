import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Brand } from 'src/ai-quip/brand/entities/brand.entity';
import { CurrentSituation } from 'src/ai-quip/current-situation/entities/current-situation.entity';
import { EquipmentType } from 'src/ai-quip/equipment-type/entities/equipment-type.entity';
import { MachineryType } from 'src/ai-quip/machinery-type/entities/machinery-type.entity';
import { Model } from 'src/ai-quip/model/entities/model.entity';
import { TechnicalState } from 'src/ai-quip/technical-state/entities/technical-state.entity';
import { EquipmentRules } from 'src/config/rules/equipment.rules';
import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';

@ObjectType()
@Entity({ name: 'equipment' })
export class Equipment extends CBaseEntity {
  @Column({
    type: 'integer',
    name: 'inventary-number',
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
  @Field({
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
  vin: string;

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
    name: 'serial-number',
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
    name: 'fundamental-parameter',
    unique: EquipmentRules.fundamentalUnique,
    nullable: EquipmentRules.fundamentalNull,
  })
  @Field(() => Int, {
    description: 'Parametro Fundamental',
    nullable: EquipmentRules.fundamentalNull,
  })
  @AutoMap()
  fundamental: number;

  // @Field(() => UOMDto, {
  //   description: 'Unidad de Medida del Parametro Fundamental',
  //   nullable: true,
  // })
  // @AutoMap()
  // uomPF: UOMDto;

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

  // @Field(() => UOMDto, {
  //   description: 'Unidad de Medida del Peso Neto',
  //   nullable: true,
  // })
  // @AutoMap()
  // uomeW: UOMDto;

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
    name: 'usefull-life',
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
    name: 'gross-weigth',
    unique: EquipmentRules.weigthUnique,
    nullable: EquipmentRules.weigthNull,
  })
  @Field(() => Number, {
    description: 'Peso Gross',
    nullable: EquipmentRules.weigthNull,
  })
  @AutoMap()
  weigthG: number;

  // @Field(() => UOMDto, {
  //   description: 'Unidad de Medida del Peso Neto',
  //   nullable: true,
  // })
  // @AutoMap()
  // uomWG: UOMDto;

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
  observation: string;

  @Column({
    type: 'varchar',
    name: 'serial-number-engine',
    unique: EquipmentRules.sNumberEUnique,
    nullable: EquipmentRules.sNumberENull,
  })
  @Field(() => String, {
    description: 'Numero de Serie del Motor',
    nullable: EquipmentRules.sNumberENull,
  })
  @AutoMap()
  sNumberE: string;

  @Column({
    type: 'varchar',
    name: 'brand-model',
    unique: EquipmentRules.brandModelUnique,
    nullable: EquipmentRules.brandModelNull,
  })
  @Field(() => String, {
    description: 'Marca-Modelo del Motor',
    nullable: EquipmentRules.brandModelNull,
  })
  @AutoMap()
  brandModelE: string;

  @Column({
    type: 'varchar',
    unique: EquipmentRules.powerUnique,
    nullable: EquipmentRules.powerNull,
  })
  @Field(() => Int, {
    description: 'Potencia',
    nullable: EquipmentRules.powerNull,
  })
  @AutoMap()
  power: number;

  // @Field(() => UOMDto, {
  //   description: 'Unidad de Medida de la Potencia del Motor',
  //   nullable: true,
  // })
  // @AutoMap()
  // province: UOMDto;

  @Column({
    type: 'varchar',
    unique: EquipmentRules.extentUnique,
    nullable: EquipmentRules.extentNull,
  })
  @Field(() => String, {
    description: 'Medida del Neumatico',
    nullable: EquipmentRules.extentNull,
  })
  @AutoMap()
  extent: string;

  @Column({
    type: 'integer',
    unique: EquipmentRules.rinUnique,
    nullable: EquipmentRules.rinNull,
  })
  @Field(() => Int, {
    description: 'Rin',
    nullable: EquipmentRules.rinNull,
  })
  @AutoMap()
  rin: number;

  @Column({
    type: 'integer',
    name: 'quantity-tire',
    unique: EquipmentRules.quantityUnique,
    nullable: EquipmentRules.quantityNull,
  })
  @Field(() => Int, {
    description: 'Cantidad de Neumaticos',
    nullable: EquipmentRules.quantityNull,
  })
  @AutoMap()
  quantityT: number;

  @Column({
    type: 'integer',
    unique: EquipmentRules.voltageUnique,
    nullable: EquipmentRules.quantityNull,
  })
  @Field(() => Int, {
    description: 'Voltaje de la Bateria',
    nullable: EquipmentRules.quantityNull,
  })
  @AutoMap()
  voltage: number;

  @Column({
    type: 'integer',
    unique: EquipmentRules.amperageUnique,
    nullable: EquipmentRules.amperageNull,
  })
  @Field(() => Int, {
    description: 'Amperage de la Bateria',
    nullable: EquipmentRules.amperageNull,
  })
  @AutoMap()
  amperage: number;

  @Column({
    type: 'integer',
    name: 'quantity-batery',
    unique: EquipmentRules.quantityUnique,
    nullable: EquipmentRules.quantityNull,
  })
  @Field(() => Int, {
    description: 'Cantidad de Baterias',
    nullable: EquipmentRules.quantityNull,
  })
  @AutoMap()
  quantityB: number;

  //   @Field(() => String, {
  //     description: 'Codigo del Equipo',
  //   })
  //   @AutoMap()
  //   code: string;

  //   @Field(() => EquipmentClassifier, {
  //     description: 'Clasificacion del Equipo',
  //     nullable: true,
  //   })
  //   @AutoMap()
  //   equipmentClass?: EquipmentClassifier;

  @ManyToOne(() => Brand, (b) => b.equipment, {
    onDelete: 'CASCADE',
    nullable: EquipmentRules.brandNull,
  })
  @JoinColumn({ name: 'brand_id' })
  @Field(() => Brand, {
    description: 'Marca del Equipo',
    nullable: EquipmentRules.brandNull,
  })
  @AutoMap()
  brand: Brand;

  @ManyToOne(() => Model, (m) => m.equipment, {
    onDelete: 'CASCADE',
    nullable: EquipmentRules.modelNull,
  })
  @JoinColumn({ name: 'model_id' })
  @Field(() => Model, {
    description: 'Modelo del Equipo',
    nullable: EquipmentRules.modelNull,
  })
  @AutoMap()
  model: Model;

  @ManyToOne(() => EquipmentType, (t) => t.equipment, {
    onDelete: 'CASCADE',
    nullable: EquipmentRules.equipmentTypeNull,
  })
  @JoinColumn({ name: 'equipment_type_id' })
  @Field(() => EquipmentType, {
    description: 'Tipo del Equipo',
    nullable: EquipmentRules.equipmentTypeNull,
  })
  @AutoMap()
  type: EquipmentType;

  @ManyToOne(() => MachineryType, (m) => m.equipment, {
    onDelete: 'CASCADE',
    nullable: EquipmentRules.machinaryTypeNull,
  })
  @JoinColumn({ name: 'machinery_type_id' })
  @Field(() => MachineryType, {
    description: 'Tipo del Maquinaria del Equipo',
    nullable: EquipmentRules.machinaryTypeNull,
  })
  @AutoMap()
  machinaryType: MachineryType;

  @ManyToOne(() => CurrentSituation, (c) => c.equipment, {
    onDelete: 'CASCADE',
    nullable: EquipmentRules.currentNull,
  })
  @JoinColumn({ name: 'current_situation_id' })
  @Field(() => CurrentSituation, {
    description: 'Situacion Actual del Equipo',
    nullable: EquipmentRules.currentNull,
  })
  @AutoMap()
  currentSituation: CurrentSituation;

  @ManyToOne(() => TechnicalState, (t) => t.equipment, {
    onDelete: 'CASCADE',
    nullable: EquipmentRules.technicalNull,
  })
  @JoinColumn({ name: 'technical_state_id' })
  @Field(() => TechnicalState, {
    description: 'Estado Tecnico del Equipo',
    nullable: EquipmentRules.technicalNull,
  })
  @AutoMap()
  technicalState: TechnicalState;
}
