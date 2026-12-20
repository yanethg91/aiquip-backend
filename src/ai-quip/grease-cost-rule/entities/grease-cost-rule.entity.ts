import { Field, ObjectType } from '@nestjs/graphql';
import { Column, Entity } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';

@ObjectType()
@Entity({ name: 'grease_cost_rule' })
export class GreaseCostRule extends CBaseEntity {
  @Column({ type: 'varchar', length: 50, unique: true, nullable: false })
  @Field({ description: 'Codigo unico de la regla', nullable: false })
  @AutoMap()
  code: string;

  @Column({ type: 'varchar', length: 150, nullable: false })
  @Field({
    description: 'Nombre de la regla de costo de grasa',
    nullable: false,
  })
  @AutoMap()
  name: string;

  @Column({ type: 'float', nullable: false })
  @Field({ description: 'Consumo por hora (kg)', nullable: false })
  @AutoMap()
  consumptionPerHour: number;

  @Column({ type: 'float', nullable: false })
  @Field({ description: 'Precio por unidad', nullable: false })
  @AutoMap()
  pricePerUnit: number;

  @Column({ type: 'varchar', length: 10, nullable: false, default: 'VES' })
  @Field({ description: 'Moneda del precio', nullable: false })
  @AutoMap()
  currency: string;

  @Column({ type: 'date', nullable: false })
  @Field({ description: 'Fecha de vigencia', nullable: false })
  @AutoMap()
  effectiveDate: string;

  @Column({ type: 'boolean', default: true, nullable: false })
  @Field({ description: 'Indica si la regla esta activa', nullable: false })
  @AutoMap()
  isActive: boolean;
}
