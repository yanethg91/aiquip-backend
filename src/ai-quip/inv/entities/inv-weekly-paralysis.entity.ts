import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, Index } from 'typeorm';

@ObjectType()
@Entity({ name: 'inv_weekly_paralysis' })
@Index(['entityCode', 'typeCode', 'weekNumber', 'year'])
export class InvWeeklyParalysis extends CBaseEntity {
  @Column({ type: 'varchar', length: 20, name: 'entity_code' })
  @Field({ description: 'Código de entidad (REEUP)' })
  @AutoMap()
  entityCode: string;

  @Column({ type: 'varchar', length: 20, name: 'type_code' })
  @Field({ description: 'Código de tipo de equipo' })
  @AutoMap()
  typeCode: string;

  @Column({ type: 'integer', name: 'week_number' })
  @Field({ description: 'Número de semana' })
  @AutoMap()
  weekNumber: number;

  @Column({ type: 'varchar', length: 10, name: 'year' })
  @Field({ description: 'Año' })
  @AutoMap()
  year: string;

  @Column({ type: 'int', default: 0, name: 'total_inventory' })
  @Field({ description: 'Inventario total', defaultValue: 0 })
  @AutoMap()
  totalInventory: number;

  @Column({ type: 'int', default: 0, name: 'paralyzed_inventory' })
  @Field({ description: 'Inventario paralizado', defaultValue: 0 })
  @AutoMap()
  paralyzedInventory: number;

  @Column({ type: 'int', default: 0, name: 'active_park' })
  @Field({ description: 'Parque activo', defaultValue: 0 })
  @AutoMap()
  activePark: number;

  @Column({
    type: 'decimal',
    precision: 14,
    scale: 2,
    default: 0,
    name: 'inventory_value',
  })
  @Field({ description: 'Valor del inventario', defaultValue: 0 })
  @AutoMap()
  inventoryValue: number;
}
