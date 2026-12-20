import { Field, ObjectType } from '@nestjs/graphql';
import { Column, Entity } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';

@ObjectType()
@Entity({ name: 'depreciation_rule' })
export class DepreciationRule extends CBaseEntity {
  @Column({ type: 'varchar', length: 50, unique: true, nullable: false })
  @Field({ description: 'Código único de la regla', nullable: false })
  @AutoMap()
  code: string;

  @Column({ type: 'varchar', length: 150, nullable: false })
  @Field({ description: 'Nombre de la regla de depreciación', nullable: false })
  @AutoMap()
  name: string;

  @Column({ type: 'float', nullable: false })
  @Field({
    description: 'Tasa anual de depreciación (ej: 0.10 = 10%)',
    nullable: false,
  })
  @AutoMap()
  annualRate: number;

  @Column({ type: 'float', nullable: false })
  @Field({
    description: 'Valor residual estimado (porcentaje del valor inicial)',
    nullable: false,
  })
  @AutoMap()
  residualValuePercentage: number;

  @Column({ type: 'int', nullable: false })
  @Field({ description: 'Vida útil estimada en años', nullable: false })
  @AutoMap()
  usefulLifeYears: number;

  @Column({ type: 'date', nullable: false })
  @Field({ description: 'Fecha de vigencia', nullable: false })
  @AutoMap()
  effectiveDate: string;

  @Column({ type: 'boolean', default: true, nullable: false })
  @Field({ description: 'Indica si la regla está activa', nullable: false })
  @AutoMap()
  isActive: boolean;
}
