import { Field, ID, ObjectType } from '@nestjs/graphql';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Equipment } from './equipment.entity';

@ObjectType('EquipmentWheel')
@Entity({ name: 'equipment_wheels' })
export class EquipmentWheel {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @ManyToOne(() => Equipment, { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'equipmentId' })
  @Field(() => Equipment, { nullable: true })
  equipment: Equipment;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  measure: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  rin: string;

  @Column('integer', { nullable: true })
  @Field(() => Number, { nullable: true })
  amount: number;
}
