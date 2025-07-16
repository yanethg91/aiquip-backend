import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { Equipment } from '../../../ai-quip/equipment/entities/equipment.entity';
import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';

@ObjectType()
@Entity({ name: 'depreciation' })
export class Depreciation extends CBaseEntity {
  @Column({
    type: 'float',
    default: 0,
    nullable: false,
    name: 'initial_value',
  })
  @Field(() => Number, {
    description: 'Valor inicial',
    nullable: false,
  })
  @AutoMap()
  initialValue: number;

  @Column({
    type: 'float',
    default: 0,
    nullable: false,
    name: 'book_value',
  })
  @Field(() => Number, {
    description: 'Valor contable',
    nullable: false,
  })
  @AutoMap()
  bookValue: number;

  @Column({
    type: 'float',
    default: 0,
    nullable: false,
    name: 'rate_depreciation',
  })
  @Field(() => Number, {
    description: 'Tasa a depreciar',
    nullable: false,
  })
  @AutoMap()
  rateDepreciation: number;

  @Column({
    type: 'float',
    name: 'accumulated_depreciation',
    nullable: false,
  })
  @Field(() => Number, {
    description: 'Depreciación acumulada',
    nullable: false,
  })
  @AutoMap()
  accumulatedDepreciation: number;

  @Column({
    type: 'float',
    name: 'residual_value',
    nullable: false,
  })
  @Field(() => Number, {
    description: 'Valor residual',
    nullable: false,
  })
  @AutoMap()
  residualValue: number;

  @ManyToOne(() => Equipment, (e) => e.depreciation, {
    onDelete: 'CASCADE',
    nullable: false,
  })
  @JoinColumn({ name: 'equipment_id' })
  @Field(() => String, {
    description: 'Equipo',
    nullable: false,
  })
  @AutoMap()
  equipment: Equipment;

  @Column({
    type: 'varchar',
    name: 'id_equipment',
    nullable: false,
  })
  @Field(() => String, {
    description: 'Id del equipo',
    nullable: false,
  })
  @AutoMap()
  equipmentId: string;
}
