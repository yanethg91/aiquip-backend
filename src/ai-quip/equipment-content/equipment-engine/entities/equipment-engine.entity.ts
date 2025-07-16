import { CBaseEntity } from '@ai-package/nest-common';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { EngineType } from '../../../../ai-quip/engine-type/entities/engine-type.entity';
import { Equipment } from '../../../../ai-quip/equipment/entities/equipment.entity';
import { Uom } from '../../../../ai-quip/uom/entities/uom.entity';
import { EquipmentEngineRules } from '../../../../config/rules/equipment-engine.rules';
import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';

@ObjectType()
@Entity({
  name: 'equipment_engine',
})
export class EquipmentEngine extends CBaseEntity {
  @Column({
    type: 'varchar',
    name: 'serialNumber',
    unique: EquipmentEngineRules.serialNumberUnique,
    nullable: EquipmentEngineRules.serialNumberNull,
  })
  @Field(() => String, {
    description: EquipmentEngineRules.serialNumberDescription,
    nullable: EquipmentEngineRules.serialNumberNull,
  })
  serialNumber: string;

  @Column({
    type: 'varchar',
    name: 'brandModel',
    unique: EquipmentEngineRules.brandModelUnique,
    nullable: EquipmentEngineRules.brandModelNull,
  })
  @Field(() => String, {
    description: EquipmentEngineRules.brandModelDescription,
    nullable: EquipmentEngineRules.brandModelNull,
  })
  brandModel: string;

  @Column({
    type: 'integer',
    name: 'power',
    unique: EquipmentEngineRules.powerUnique,
    nullable: EquipmentEngineRules.powerNull,
  })
  @Field(() => Int, {
    description: EquipmentEngineRules.powerDescription,
    nullable: EquipmentEngineRules.powerNull,
  })
  power: number;

  // FK

  @ManyToOne(() => Equipment, (e) => e.equipmentEngine, {
    onDelete: 'CASCADE',
    nullable: true,
  })
  @JoinColumn({ name: 'engine_equipment' })
  @Field(() => Equipment, {
    description: EquipmentEngineRules.engineTypeDescription,
    nullable: EquipmentEngineRules.engineTypeNull,
  })
  equipment: Equipment;

  @ManyToOne(() => EngineType, (engineType) => engineType.engines, {
    onDelete: 'CASCADE',
    nullable: true,
  })
  @JoinColumn({ name: 'engine_type' })
  @Field(() => EngineType, {
    description: EquipmentEngineRules.engineTypeDescription,
    nullable: EquipmentEngineRules.engineTypeNull,
  })
  engineType: EngineType;

  @ManyToOne(() => Uom, (e) => e.id, {
    onDelete: 'CASCADE',
    nullable: true,
  })
  @JoinColumn({ name: 'unit_of_measurement' })
  @Field(() => Uom, {
    description: EquipmentEngineRules.uomDescription,
    nullable: EquipmentEngineRules.uomNull,
  })
  uom: Uom;
}
