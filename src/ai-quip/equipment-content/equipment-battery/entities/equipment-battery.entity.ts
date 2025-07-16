import { CBaseEntity } from '@ai-package/nest-common';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Equipment } from '../../../../ai-quip/equipment/entities/equipment.entity';
import { EquipmentBatteryRules } from '../../../../config/rules/equipment-battery.rules';
import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';

@ObjectType()
@Entity({
  name: 'equipment_battery',
})
export class EquipmentBattery extends CBaseEntity {
  @Column({
    type: 'integer',
    name: 'amperage',
    unique: EquipmentBatteryRules.amperageUnique,
    nullable: EquipmentBatteryRules.amperageNull,
  })
  @Field(() => Int, {
    description: EquipmentBatteryRules.amperageDescription,
    nullable: EquipmentBatteryRules.amperageNull,
  })
  amperage: number;

  @Column({
    type: 'integer',
    name: 'voltage',
    unique: EquipmentBatteryRules.voltageUnique,
    nullable: EquipmentBatteryRules.voltageNull,
  })
  @Field(() => Int, {
    description: EquipmentBatteryRules.voltageDescription,
    nullable: EquipmentBatteryRules.voltageNull,
  })
  voltage: number;

  @Column({
    type: 'integer',
    name: 'amount',
    unique: EquipmentBatteryRules.amountUnique,
    nullable: EquipmentBatteryRules.amountNull,
  })
  @Field(() => Int, {
    description: EquipmentBatteryRules.amountDescription,
    nullable: EquipmentBatteryRules.amountNull,
  })
  amount: number;

  @ManyToOne(() => Equipment, (e) => e.equipmentBattery, {
    onDelete: 'CASCADE',
    nullable: true,
  })
  @JoinColumn({ name: 'battery_equipment' })
  @Field(() => Equipment, {
    description: 'Unidad de Medida del Peso Neto',
    nullable: true,
  })
  equipment: Equipment;
}
