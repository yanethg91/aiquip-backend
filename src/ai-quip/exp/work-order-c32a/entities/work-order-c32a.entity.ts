import { AutoMap } from '@automapper/classes';
import { Field, Float, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity } from 'typeorm';

@ObjectType()
@Entity({ name: 'exp_work_order_c32a' })
export class WorkOrderC32A extends CBaseEntity {
  @Column({ type: 'varchar', length: 20, name: 'date' })
  @Field({ description: 'Fecha de la orden de trabajo', nullable: false })
  @AutoMap()
  date: string;

  @Column({ type: 'varchar', length: 50, name: 'equipment_code' })
  @Field({ description: 'Código de equipo', nullable: false })
  @AutoMap()
  equipmentCode: string;

  @Column({ type: 'varchar', length: 100, name: 'brand_model' })
  @Field({ description: 'Marca-Modelo', nullable: false })
  @AutoMap()
  brandModel: string;

  @Column({ type: 'varchar', length: 100, name: 'company' })
  @Field({ description: 'Empresa', nullable: false })
  @AutoMap()
  company: string;

  @Column({ type: 'varchar', length: 50, name: 'brigade' })
  @Field({ description: 'Brigada', nullable: false })
  @AutoMap()
  brigade: string;

  @Column({ type: 'varchar', length: 100, name: 'work' })
  @Field({ description: 'Tipo de trabajo', nullable: false })
  @AutoMap()
  work: string;

  @Column({ type: 'varchar', length: 100, name: 'operator' })
  @Field({ description: 'Operador', nullable: false })
  @AutoMap()
  operator: string;

  @Column({ type: 'varchar', length: 50, name: 'chapilla' })
  @Field({ description: 'Chapilla', nullable: false })
  @AutoMap()
  chapilla: string;

  @Column({ type: 'jsonb', name: 'operations', nullable: true })
  @Field({
    description:
      'Operaciones (hasta 7) con código norma, descripción, distancia de volteo, producción planificada, tiempo productivo planificado, tiempos reales, interrupciones con claves oficiales',
    nullable: true,
  })
  @AutoMap()
  operations?: any;

  @Column({ type: 'float', name: 'fuel_supplied', default: 0 })
  @Field(() => Float, {
    description: 'Combustible suministrado (litros)',
    defaultValue: 0,
  })
  @AutoMap()
  fuelSupplied: number;

  @Column({ type: 'float', name: 'fhe_daily', default: 0 })
  @Field(() => Float, { description: 'FHE diario calculado', defaultValue: 0 })
  @AutoMap()
  fheDaily: number;
}
