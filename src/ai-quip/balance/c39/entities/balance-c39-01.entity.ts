import { AutoMap } from '@automapper/classes';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, Index } from 'typeorm';

@ObjectType()
@Entity({ name: 'balance_c39_01_capacity' })
@Index(['entityCode', 'year'])
export class BalanceC3901 extends CBaseEntity {
  @Column({ type: 'varchar', length: 20, name: 'entity_code' })
  @Field({ description: 'Código de entidad' })
  @AutoMap()
  entityCode: string;

  @Column({ type: 'varchar', length: 10, name: 'year' })
  @Field({ description: 'Año' })
  @AutoMap()
  year: string;

  @Column({ type: 'varchar', length: 100, name: 'brand_model' })
  @Field({ description: 'Marca-Modelo' })
  @AutoMap()
  brandModel: string;

  @Column({ type: 'int', name: 'real_capacity' })
  @Field(() => Int, { description: 'Capacidad real del parque' })
  @AutoMap()
  realCapacity: number;

  @Column({ type: 'decimal', precision: 14, scale: 2, name: 'capacity_value' })
  @Field(() => Int, { description: 'Valor de la capacidad' })
  @AutoMap()
  capacityValue: number;

  @Column({ type: 'int', name: 'active_park', nullable: true })
  @Field(() => Int, { description: 'Parque activo', nullable: true })
  @AutoMap()
  activePark?: number;

  @Column({
    type: 'decimal',
    precision: 14,
    scale: 2,
    name: 'inventory_value',
    nullable: true,
  })
  @Field(() => Int, { description: 'Valor del inventario', nullable: true })
  @AutoMap()
  inventoryValue?: number;
}
