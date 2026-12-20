import { Field, ID, ObjectType } from '@nestjs/graphql';
import { Column, Entity, JoinColumn, JoinTable, ManyToMany, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Uom } from '../../uom/uom.entity';
import { Equipment } from '../../equipment/equipment.entity';

/**
 * Norma de rendimiento del equipo (RF-EXP-01/18): código, descripción de la
 * operación, unidad de medida, tipo (construcción/transporte) y rendimiento
 * horario por equipo asociado.
 */
@ObjectType('EquipmentStandard')
@Entity({ name: 'equipment_standards' })
export class EquipmentStandard {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  code: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  capacity: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  type: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  operationDescription: string;

  @ManyToOne(() => Uom, { nullable: true })
  @JoinColumn({ name: 'uomId' })
  @Field(() => Uom, { nullable: true })
  uom: Uom;

  @ManyToMany(() => Equipment, { nullable: true })
  @JoinTable({ name: 'standard_equipments' })
  @Field(() => [Equipment], { nullable: 'items' })
  selectedEquipments: Equipment[];
}
