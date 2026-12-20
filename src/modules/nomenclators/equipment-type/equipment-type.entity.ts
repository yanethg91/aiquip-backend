import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { EquipmentGroup } from '../../nomenclators/equipment-group/equipment-group.entity';

@ObjectType('EquipmentType')
@Entity({ name: 'equipment_types' })
export class EquipmentType {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  name: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  initials: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  code: string;

  @Column('boolean', { nullable: true })
  @Field(() => Boolean, { nullable: true })
  selectedToBalance: boolean;

  @ManyToOne(() => EquipmentGroup, { nullable: true })
  @JoinColumn({ name: 'equipmentGroupId' })
  @Field(() => EquipmentGroup, { nullable: true })
  equipmentGroup: EquipmentGroup;

}
