import { Field, ObjectType } from '@nestjs/graphql';
import { Column, Entity } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';

@ObjectType()
@Entity({ name: 'capital_cost_rule' })
export class CapitalCostRule extends CBaseEntity {
  @Column({ type: 'varchar', length: 50, unique: true, nullable: false })
  @Field({ description: 'Código único de la regla', nullable: false })
  @AutoMap()
  code: string;

  @Column({ type: 'varchar', length: 150, nullable: false })
  @Field({
    description: 'Nombre de la regla de costo de capital',
    nullable: false,
  })
  @AutoMap()
  name: string;

  @Column({ type: 'float', nullable: false })
  @Field({
    description: 'Tasa de interés anual (ej: 0.12 = 12%)',
    nullable: false,
  })
  @AutoMap()
  annualInterestRate: number;

  @Column({ type: 'float', nullable: false })
  @Field({
    description: 'Fracción del valor financiada (ej: 0.8 = 80%)',
    nullable: false,
  })
  @AutoMap()
  financedPercentage: number;

  @Column({ type: 'date', nullable: false })
  @Field({ description: 'Fecha de vigencia', nullable: false })
  @AutoMap()
  effectiveDate: string;

  @Column({ type: 'boolean', default: true, nullable: false })
  @Field({ description: 'Indica si la regla está activa', nullable: false })
  @AutoMap()
  isActive: boolean;
}
