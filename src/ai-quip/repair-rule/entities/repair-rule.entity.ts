import { Field, ObjectType } from '@nestjs/graphql';
import { Column, Entity } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';

@ObjectType()
@Entity({ name: 'repair_rule' })
export class RepairRule extends CBaseEntity {
  @Column({ type: 'varchar', length: 50, unique: true, nullable: false })
  @Field({ description: 'Código único de la regla', nullable: false })
  @AutoMap()
  code: string;

  @Column({ type: 'varchar', length: 150, nullable: false })
  @Field({ description: 'Nombre de la regla de reparación', nullable: false })
  @AutoMap()
  name: string;

  @Column({ type: 'float', nullable: false })
  @Field({
    description: 'Coeficiente de reparación (ej: 0.9 o 1.0)',
    nullable: false,
  })
  @AutoMap()
  coefficient: number;

  @Column({ type: 'date', nullable: false })
  @Field({ description: 'Fecha de vigencia', nullable: false })
  @AutoMap()
  effectiveDate: string;

  @Column({ type: 'boolean', default: true, nullable: false })
  @Field({ description: 'Indica si la regla está activa', nullable: false })
  @AutoMap()
  isActive: boolean;
}
