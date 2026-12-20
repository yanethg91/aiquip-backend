import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { EquipmentType } from '../../nomenclators/equipment-type/equipment-type.entity';

@ObjectType('FuelConsumption')
@Entity({ name: 'fuel_consumptions' })
export class FuelConsumption {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  description: string;

  @Column('decimal', { precision: 18, scale: 4, nullable: true })
  @Field(() => Number, { nullable: true })
  consumptionValue: number;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  entityCode: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  year: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  month: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  brigade: string;

  @ManyToOne(() => EquipmentType, { nullable: true })
  @JoinColumn({ name: 'equipmentTypeId' })
  @Field(() => EquipmentType, { nullable: true })
  equipmentType: EquipmentType;

  @Column('json', { nullable: true })
  @Field(() => GraphQLJSON, { nullable: true })
  data: any;

}
