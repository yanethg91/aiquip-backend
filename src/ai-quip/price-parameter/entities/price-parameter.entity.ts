import { Field, ObjectType } from '@nestjs/graphql';
import { Column, Entity } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';

@ObjectType()
@Entity({ name: 'price_parameter' })
export class PriceParameter extends CBaseEntity {
  @Column({ type: 'varchar', length: 50, unique: true, nullable: false })
  @Field({ description: 'Código único del parámetro', nullable: false })
  @AutoMap()
  code: string;

  @Column({ type: 'varchar', length: 150, nullable: false })
  @Field({ description: 'Nombre del parámetro', nullable: false })
  @AutoMap()
  name: string;

  @Column({ type: 'float', nullable: false })
  @Field(() => Number, { description: 'Valor del parámetro', nullable: false })
  @AutoMap()
  value: number;

  @Column({ type: 'varchar', length: 50, nullable: false })
  @Field({ description: 'Unidad (ej: $/L, $/kWh, $/kg)', nullable: false })
  @AutoMap()
  unit: string;

  @Column({ type: 'date', nullable: false })
  @Field(() => String, { description: 'Fecha de vigencia', nullable: false })
  @AutoMap()
  effectiveDate: string;

  @Column({ type: 'varchar', length: 150, nullable: true })
  @Field({ description: 'Fuente del precio', nullable: true })
  @AutoMap()
  source: string;
}
