import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { CurrentSituation } from 'src/ai-quip/current-situation/entities/current-situation.entity';
import { Depreciation } from 'src/ai-quip/depreciation/entities/depreciation.entity';
import { EquipmentClassifier } from 'src/ai-quip/equipment-classifier/entities/equipment-classifier.entity';
import { LegalPerson } from 'src/ai-quip/legal-person/entities/legal-person.entity';
import { Province } from 'src/ai-quip/province/entities/province.entity';
import { TechnicalState } from 'src/ai-quip/technical-state/entities/technical-state.entity';
import { Uom } from 'src/ai-quip/uom/entities/uom.entity';
import { EquipmentRules } from 'src/config/rules/equipment.rules';
import { Column, Entity, JoinColumn, ManyToOne, OneToMany } from 'typeorm';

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
  uomW: Uom;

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

  @ManyToOne(() => Uom, (u) => u.uomWG, {
    onDelete: 'CASCADE',
    nullable: true,
  })
  @JoinColumn({ name: 'gross_weigth-uom_id' })
  @Field(() => Uom, {
    description: 'Unidad de Medida del Peso Bruto',
    nullable: true,
  })
  @AutoMap()
  uomWG: Uom;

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
  sNumberE?: string;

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
  brandModelE?: string;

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
  power?: number;

  @ManyToOne(() => Uom, (u) => u.powerUom, {
    onDelete: 'CASCADE',
    nullable: true,
  })
  @JoinColumn({ name: 'power_uom_id' })
  @Field(() => Uom, {
    description: 'Unidad de Medida de la Potencia del Motor',
    nullable: true,
  })
  @AutoMap()
  powerUom?: Uom;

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
  extent?: string;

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
  rin?: number;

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
  quantityT?: number;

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
  voltage?: number;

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
  amperage?: number;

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
  quantityB?: number;

  @ManyToOne(() => EquipmentClassifier, (b) => b.equipment, {
    onDelete: 'CASCADE',
    nullable: EquipmentRules.classifierNull,
  })
  @JoinColumn({ name: 'equipment_classifier_id' })
  @Field(() => EquipmentClassifier, {
    description: 'Clasificador del equipo',
    nullable: EquipmentRules.classifierNull,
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

  @ManyToOne(() => Province, (p) => p.equipment, {
    onDelete: 'CASCADE',
    nullable: EquipmentRules.provinceNull,
  })
  @JoinColumn({ name: 'province_id' })
  @Field(() => Province, {
    description: 'Provincia del Equipo',
    nullable: EquipmentRules.provinceNull,
  })
  @AutoMap()
  province: Province;

  @ManyToOne(() => LegalPerson, (l) => l.equipment, {
    onDelete: 'CASCADE',
    nullable: false,
  })
  @JoinColumn({ name: 'legal_person_id' })
  @Field(() => LegalPerson, {
    description: 'Entidad a la que pertenece el Equipo',
    nullable: false,
  })
  @AutoMap()
  legalPerson: LegalPerson;

  @OneToMany(() => Depreciation, (d) => d.equipment, {
    cascade: true,
  })
  @Field(() => [Depreciation], {
    description: 'Depreciacion del Equipo',
  })
  @AutoMap()
  depreciation?: Depreciation[];
}
