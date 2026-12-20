import { AutoMap } from '@automapper/classes';
import { Field, Float, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity } from 'typeorm';

@ObjectType()
@Entity({ name: 'exp_fuel_consumption' })
export class FuelConsumption extends CBaseEntity {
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

  @Column({ type: 'float', name: 'liters_consumed', default: 0 })
  @Field(() => Float, {
    description: 'Litros consumidos',
    defaultValue: 0,
  })
  @AutoMap()
  litersConsumed: number;

  @Column({ type: 'float', name: 'norm_comparison', default: 0 })
  @Field(() => Float, {
    description: 'Comparación con norma',
    defaultValue: 0,
  })
  @AutoMap()
  normComparison: number;

  @Column({ type: 'float', name: 'physical_performance_per_liter', default: 0 })
  @Field(() => Float, {
    description: 'Rendimiento físico por litro',
    defaultValue: 0,
  })
  @AutoMap()
  physicalPerformancePerLiter: number;

  @Column({ type: 'boolean', default: false, name: 'excess_consumption_alert' })
  @Field(() => Boolean, {
    description: 'Alerta de consumo excesivo',
    defaultValue: false,
  })
  @AutoMap()
  excessConsumptionAlert: boolean;
}
