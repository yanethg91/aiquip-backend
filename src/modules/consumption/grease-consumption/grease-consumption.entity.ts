import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { EquipmentType } from '../../nomenclators/equipment-type/equipment-type.entity';

@ObjectType('GreaseConsumption')
@Entity({ name: 'grease_consumptions' })
export class GreaseConsumption {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  consumptionUnder100: number;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  consumption100to150: number;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  consumption150to200: number;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  consumptionOver200: number;

  @ManyToOne(() => EquipmentType, { nullable: true })
  @JoinColumn({ name: 'equipmentTypeId' })
  @Field(() => EquipmentType, { nullable: true })
  equipmentType: EquipmentType;

}
