import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Equipment } from 'src/ai-quip/equipment/entities/equipment.entity';
import { Entity, Column, JoinColumn, ManyToOne } from 'typeorm';

@ObjectType()
@Entity({ name: 'depreciation' })
export class Depreciation extends CBaseEntity {
  @Column({
    type: 'varchar',
    nullable: false,
  })
  @Field(() => String, {
    description: 'Mes de la depreciacion',
    nullable: false,
  })
  @AutoMap()
  month: string;

  @Column({
    type: 'varchar',
    nullable: false,
  })
  @Field(() => String, {
    description: 'Año de la depreciacion',
    nullable: false,
  })
  @AutoMap()
  year: string;

  @Column({
    type: 'float',
    default: 0,
    nullable: false,
  })
  @Field(() => Number, {
    description: 'Depreciacion',
    nullable: false,
  })
  @AutoMap()
  depreciation: number;

  @Column({
    type: 'float',
    name: 'current_value',
    nullable: false,
  })
  @Field(() => Number, {
    description: 'Valor actual',
    nullable: false,
  })
  @AutoMap()
  currentValue: number;

  @ManyToOne(() => Equipment, (e) => e.depreciation, {
    onDelete: 'CASCADE',
    nullable: false,
  })
  @JoinColumn({ name: 'equipment_id' })
  @Field(() => Equipment, {
    description: 'Provincia del Equipo',
    nullable: false,
  })
  @AutoMap()
  equipment: Equipment;
}
