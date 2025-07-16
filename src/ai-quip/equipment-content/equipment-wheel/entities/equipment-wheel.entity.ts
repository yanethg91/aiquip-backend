import { CBaseEntity } from '@ai-package/nest-common';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { EquipmentWheelRules } from '../../../../config/rules/equipment-wheel.rules';
import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { Equipment } from '../../../equipment/entities/equipment.entity';

@ObjectType()
@Entity({
  name: 'equipment_wheel',
})
export class EquipmentWheel extends CBaseEntity {
  @Column({
    type: 'integer',
    name: 'rin',
    unique: EquipmentWheelRules.rinUnique,
    nullable: EquipmentWheelRules.rinNull,
  })
  @Field(() => Int, {
    description: EquipmentWheelRules.rinDescription,
    nullable: EquipmentWheelRules.rinNull,
  })
  rin: number;

  @Column({
    type: 'varchar',
    name: 'measure',
    unique: EquipmentWheelRules.measureUnique,
    nullable: EquipmentWheelRules.measureNull,
  })
  @Field(() => String, {
    description: EquipmentWheelRules.measureDescription,
    nullable: EquipmentWheelRules.measureNull,
  })
  measure: string;

  @Column({
    type: 'integer',
    name: 'amount',
    unique: EquipmentWheelRules.amountUnique,
    nullable: EquipmentWheelRules.amountNull,
  })
  @Field(() => Int, {
    description: EquipmentWheelRules.amountDescription,
    nullable: EquipmentWheelRules.amountNull,
  })
  amount: number;

  @ManyToOne(() => Equipment, (e) => e.equipmentWheel, {
    onDelete: 'CASCADE',
    nullable: true,
  })
  @JoinColumn({ name: 'equipment' })
  @Field(() => Equipment, {
    description: 'Unidad de Medida del Peso Neto',
    nullable: true,
  })
  equipment: Equipment;
}
