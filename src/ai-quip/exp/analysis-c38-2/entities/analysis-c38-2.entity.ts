import { AutoMap } from '@automapper/classes';
import { Field, Float, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity } from 'typeorm';

@ObjectType()
@Entity({ name: 'exp_analysis_c38_2' })
export class AnalysisC38_2 extends CBaseEntity {
  @Column({ type: 'varchar', length: 10, name: 'year' })
  @Field({ description: 'Año', nullable: false })
  @AutoMap()
  year: string;

  @Column({ type: 'varchar', length: 10, name: 'month' })
  @Field({ description: 'Mes', nullable: false })
  @AutoMap()
  month: string;

  @Column({ type: 'float', name: 'shift_coefficient', default: 0 })
  @Field(() => Float, {
    description: 'Coeficiente de turno',
    defaultValue: 0,
  })
  @AutoMap()
  shiftCoefficient: number;

  @Column({
    type: 'jsonb',
    name: 'percentage_indicators_on_fhe',
    nullable: true,
  })
  @Field({
    description: 'Indicadores porcentuales sobre FHE',
    nullable: true,
  })
  @AutoMap()
  percentageIndicatorsOnFhe?: any;

  @Column({ type: 'float', name: 'capacity_utilization', default: 0 })
  @Field(() => Float, {
    description: 'Utilización de capacidad',
    defaultValue: 0,
  })
  @AutoMap()
  capacityUtilization: number;

  @Column({ type: 'float', name: 'performance_per_liter', default: 0 })
  @Field(() => Float, {
    description: 'Rendimiento por litro',
    defaultValue: 0,
  })
  @AutoMap()
  performancePerLiter: number;
}
