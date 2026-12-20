import { AutoMap } from '@automapper/classes';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, Index } from 'typeorm';

@ObjectType()
@Entity({ name: 'balance_c39_03_tech_balance' })
@Index(['entityCode', 'year'])
export class BalanceC3903 extends CBaseEntity {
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

  @Column({ type: 'int', name: 'park_capacity' })
  @Field(() => Int, { description: 'Capacidad del parque' })
  @AutoMap()
  parkCapacity: number;

  @Column({ type: 'int', name: 'plan_demand' })
  @Field(() => Int, { description: 'Demanda del plan' })
  @AutoMap()
  planDemand: number;

  @Column({ type: 'varchar', length: 20, name: 'solution' })
  @Field({ description: 'Solución: SOBRA, FALTA, RG, REPOSICION, INCREMENTO' })
  @AutoMap()
  solution: 'SOBRA' | 'FALTA' | 'RG' | 'REPOSICION' | 'INCREMENTO';

  @Column({ type: 'text', name: 'justification' })
  @Field({ description: 'Justificación de la solución' })
  @AutoMap()
  justification: string;

  @Column({ type: 'int', name: 'quantity', nullable: true })
  @Field(() => Int, {
    description: 'Cantidad de equipos para la solución',
    nullable: true,
  })
  @AutoMap()
  quantity?: number;
}
