import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity } from 'typeorm';

@ObjectType()
@Entity({ name: 'exp_tariff' })
export class Tariff extends CBaseEntity {
  @Column({ type: 'varchar', length: 50, name: 'equipment_code' })
  @Field({ description: 'Código de equipo', nullable: false })
  @AutoMap()
  equipmentCode: string;

  @Column({ type: 'varchar', length: 100, name: 'brand_model' })
  @Field({ description: 'Marca-Modelo', nullable: false })
  @AutoMap()
  brandModel: string;

  @Column({ type: 'varchar', length: 50, name: 'equipment_type' })
  @Field({ description: 'Tipo de equipo', nullable: false })
  @AutoMap()
  equipmentType: string;

  @Column({ type: 'jsonb', name: 'columns_1_to_15', nullable: true })
  @Field({
    description: '15 columnas de la tarifa horaria',
    nullable: true,
  })
  @AutoMap()
  columns1To15?: any;

  @Column({ type: 'boolean', default: false, name: 'with_operator' })
  @Field(() => Boolean, {
    description: 'Con operador',
    defaultValue: false,
  })
  @AutoMap()
  withOperator: boolean;

  @Column({ type: 'boolean', default: false, name: 'without_operator' })
  @Field(() => Boolean, {
    description: 'Sin operador',
    defaultValue: false,
  })
  @AutoMap()
  withoutOperator: boolean;

  @Column({ type: 'boolean', default: false, name: 'with_fuel' })
  @Field(() => Boolean, {
    description: 'Con combustible',
    defaultValue: false,
  })
  @AutoMap()
  withFuel: boolean;

  @Column({ type: 'boolean', default: false, name: 'without_fuel' })
  @Field(() => Boolean, {
    description: 'Sin combustible',
    defaultValue: false,
  })
  @AutoMap()
  withoutFuel: boolean;
}
