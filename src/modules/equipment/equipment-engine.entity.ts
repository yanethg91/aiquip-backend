import { Field, ID, ObjectType } from '@nestjs/graphql';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Equipment } from './equipment.entity';
import { EngineType } from '../nomenclators/engine-type/engine-type.entity';
import { Uom } from '../uom/uom.entity';

@ObjectType('EquipmentEngine')
@Entity({ name: 'equipment_engines' })
export class EquipmentEngine {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @ManyToOne(() => Equipment, { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'equipmentId' })
  @Field(() => Equipment, { nullable: true })
  equipment: Equipment;

  @ManyToOne(() => EngineType, { nullable: true })
  @JoinColumn({ name: 'engineTypeId' })
  @Field(() => EngineType, { nullable: true })
  engineType: EngineType;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  serialNumber: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  brandModel: string;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  power: number;

  @ManyToOne(() => Uom, { nullable: true })
  @JoinColumn({ name: 'uomId' })
  @Field(() => Uom, { nullable: true })
  uom: Uom;
}
