import { Field, ObjectType } from '@nestjs/graphql';
import { Column, Entity } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';

@ObjectType()
@Entity({ name: 'profit_rule' })
export class ProfitRule extends CBaseEntity {
  @Column({ type: 'varchar', length: 50, unique: true, nullable: false })
  @Field({ description: 'Codigo unico de la regla', nullable: false })
  @AutoMap()
  code: string;

  @Column({ type: 'varchar', length: 150, nullable: false })
  @Field({ description: 'Nombre de la regla de utilidad', nullable: false })
  @AutoMap()
  name: string;

  @Column({ type: 'float', nullable: false })
  @Field({
    description: 'Porcentaje de utilidad (ej: 0.15 = 15%)',
    nullable: false,
  })
  @AutoMap()
  profitMarginPercentage: number;

  @Column({ type: 'date', nullable: false })
  @Field({ description: 'Fecha de vigencia', nullable: false })
  @AutoMap()
  effectiveDate: string;

  @Column({ type: 'boolean', default: true, nullable: false })
  @Field({ description: 'Indica si la regla esta activa', nullable: false })
  @AutoMap()
  isActive: boolean;
}
