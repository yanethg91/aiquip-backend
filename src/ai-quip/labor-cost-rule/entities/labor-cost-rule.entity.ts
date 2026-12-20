import { Field, ObjectType } from '@nestjs/graphql';
import { Column, Entity } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';

@ObjectType()
@Entity({ name: 'labor_cost_rule' })
export class LaborCostRule extends CBaseEntity {
  @Column({ type: 'varchar', length: 50, unique: true, nullable: false })
  @Field({ description: 'Código único de la regla', nullable: false })
  @AutoMap()
  code: string;

  @Column({ type: 'varchar', length: 150, nullable: false })
  @Field({
    description: 'Nombre de la regla de costo de mano de obra',
    nullable: false,
  })
  @AutoMap()
  name: string;

  @Column({ type: 'float', nullable: false })
  @Field({
    description: 'Valor del costo de mano de obra (monto por hora)',
    nullable: false,
  })
  @AutoMap()
  value: number;

  @Column({ type: 'varchar', length: 50, nullable: false, default: 'VES' })
  @Field({ description: 'Moneda del valor (VES, USD, etc.)', nullable: false })
  @AutoMap()
  currency: string;

  @Column({ type: 'date', nullable: false })
  @Field({ description: 'Fecha de vigencia', nullable: false })
  @AutoMap()
  effectiveDate: string;

  @Column({ type: 'boolean', default: true, nullable: false })
  @Field({ description: 'Indica si la regla está activa', nullable: false })
  @AutoMap()
  isActive: boolean;
}
