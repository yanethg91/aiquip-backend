import { AutoMap } from '@automapper/classes';
import { Field, Float, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity } from 'typeorm';

@ObjectType()
@Entity({ name: 'exp_utilization_c34' })
export class UtilizationC34 extends CBaseEntity {
  @Column({ type: 'varchar', length: 10, name: 'year' })
  @Field({ description: 'Año', nullable: false })
  @AutoMap()
  year: string;

  @Column({ type: 'varchar', length: 10, name: 'month' })
  @Field({ description: 'Mes', nullable: false })
  @AutoMap()
  month: string;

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

  @Column({ type: 'float', name: 'total_hours_productive', default: 0 })
  @Field(() => Float, {
    description: 'Total de horas productivas',
    defaultValue: 0,
  })
  @AutoMap()
  totalHoursProductive: number;

  @Column({ type: 'jsonb', name: 'columns_1_to_15', nullable: true })
  @Field({
    description: 'Columnas 1 a 15 de la utilización horaria',
    nullable: true,
  })
  @AutoMap()
  columns1To15?: any;

  @Column({
    type: 'jsonb',
    name: 'logical_arithmetic_revisions',
    nullable: true,
  })
  @Field({
    description: 'Revisiones lógico-aritméticas',
    nullable: true,
  })
  @AutoMap()
  logicalArithmeticRevisions?: any;
}
