import { Field, Float, ObjectType } from '@nestjs/graphql';
import { Column, Entity, OneToMany } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { OilConsumptionRange } from './oil-consumption-range.entity';

export enum ConsumptionOilType {
  MOTOR = 'MOTOR',
  HYDRAULIC = 'HYDRAULIC',
  TRANSMISSION = 'TRANSMISSION',
}

@ObjectType()
@Entity({ name: 'oil-consumption-table' })
export class OilConsumptionTable extends CBaseEntity {
  @Column({
    type: 'varchar',
    unique: true,
    length: 150,
    nullable: false,
  })
  @Field({ description: 'Nombre de la tabla de consumo', nullable: false })
  @AutoMap()
  name: string;

  @Column({
    type: 'enum',
    enum: ConsumptionOilType,
    nullable: false,
  })
  @Field(() => ConsumptionOilType, {
    description: 'Tipo de consumo de aceite',
    nullable: false,
  })
  @AutoMap()
  consumptionType: ConsumptionOilType;

  @Column({ type: 'varchar', length: 255, nullable: true })
  @Field({ description: 'Descripción', nullable: true })
  @AutoMap()
  description: string;

  @Column({ type: 'float', nullable: true })
  @Field(() => Float, { description: 'Potencia inicial (HP)', nullable: true })
  @AutoMap()
  initialPower: number;

  @Column({ type: 'float', nullable: true })
  @Field(() => Float, { description: 'Rango de potencia (HP)', nullable: true })
  @AutoMap()
  powerRange: number;

  @OneToMany(() => OilConsumptionRange, (range) => range.consumptionTable, {
    cascade: true,
    eager: false,
  })
  @Field(() => [OilConsumptionRange], { nullable: true })
  ranges: OilConsumptionRange[];
}
