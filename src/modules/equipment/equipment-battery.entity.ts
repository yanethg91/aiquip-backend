import { Field, ID, ObjectType } from '@nestjs/graphql';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Equipment } from './equipment.entity';

@ObjectType('EquipmentBattery')
@Entity({ name: 'equipment_batteries' })
export class EquipmentBattery {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @ManyToOne(() => Equipment, { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'equipmentId' })
  @Field(() => Equipment, { nullable: true })
  equipment: Equipment;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  amperage: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  voltage: string;

  @Column('integer', { nullable: true })
  @Field(() => Number, { nullable: true })
  amount: number;
}
