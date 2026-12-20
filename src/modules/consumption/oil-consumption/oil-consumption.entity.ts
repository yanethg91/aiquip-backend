import { Field, ID, InputType, ObjectType, registerEnumType } from '@nestjs/graphql';
import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

export enum ConsumptionTableType {
  HIDRAULICO = 'HIDRAULICO',
  TRANSMISION = 'TRANSMISION',
}

registerEnumType(ConsumptionTableType, { name: 'ConsumptionTableType' });

@ObjectType('OilConsumptionRange')
@Entity({ name: 'oil_consumption_ranges' })
export class OilConsumptionRange {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @ManyToOne(() => OilConsumptionTable, (t) => t.ranges, { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'oilConsumptionTableId' })
  @Field(() => OilConsumptionTable, { nullable: true })
  oilConsumptionTable: any;

  @Column('integer', { nullable: true })
  @Field(() => Number, { nullable: true })
  powerInferior: number;

  @Column('integer', { nullable: true })
  @Field(() => Number, { nullable: true })
  powerSuperior: number;

  @Column('integer', { nullable: true })
  @Field(() => Number, { nullable: true })
  consumptionValue: number;
}

@ObjectType('OilConsumptionTable')
@Entity({ name: 'oil_consumption_tables' })
export class OilConsumptionTable {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('simple-enum', { enum: ConsumptionTableType, nullable: true })
  @Field(() => ConsumptionTableType, { nullable: true })
  type: ConsumptionTableType;

  @OneToMany(() => OilConsumptionRange, (r) => r.oilConsumptionTable)
  @Field(() => [OilConsumptionRange], { nullable: 'items' })
  ranges: OilConsumptionRange[];
}

@InputType()
export class CreateOilConsumptionRangeInput {
  @Field(() => String, { nullable: true })
  oilConsumptionTableId?: string;

  @Field(() => Number, { nullable: true })
  powerInferior?: number;

  @Field(() => Number, { nullable: true })
  powerSuperior?: number;

  @Field(() => Number, { nullable: true })
  consumptionValue?: number;
}

@InputType()
export class UpdateOilConsumptionRangeInput extends CreateOilConsumptionRangeInput {
  @Field(() => ID)
  id: string;
}
