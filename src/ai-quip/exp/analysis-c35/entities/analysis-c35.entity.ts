import { AutoMap } from '@automapper/classes';
import { Field, Float, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity } from 'typeorm';

@ObjectType()
@Entity({ name: 'exp_analysis_c35' })
export class AnalysisC35 extends CBaseEntity {
  @Column({ type: 'varchar', length: 10, name: 'year' })
  @Field({ description: 'Año', nullable: false })
  @AutoMap()
  year: string;

  @Column({ type: 'varchar', length: 10, name: 'month' })
  @Field({ description: 'Mes', nullable: false })
  @AutoMap()
  month: string;

  @Column({ type: 'varchar', length: 50, name: 'brigade' })
  @Field({ description: 'Brigada', nullable: false })
  @AutoMap()
  brigade: string;

  @Column({ type: 'jsonb', name: 'chargeable_time_by_work', nullable: true })
  @Field({
    description: 'Tiempo cargable por trabajo',
    nullable: true,
  })
  @AutoMap()
  chargeableTimeByWork?: any;

  @Column({
    type: 'jsonb',
    name: 'chargeable_time_by_equipment',
    nullable: true,
  })
  @Field({
    description: 'Tiempo cargable por equipo',
    nullable: true,
  })
  @AutoMap()
  chargeableTimeByEquipment?: any;

  @Column({ type: 'float', name: 'tariff_applied', default: 0 })
  @Field(() => Float, { description: 'Tarifa aplicada', defaultValue: 0 })
  @AutoMap()
  tariffApplied: number;

  @Column({ type: 'jsonb', name: 'vertical_balancing', nullable: true })
  @Field({
    description: 'Balanceo vertical',
    nullable: true,
  })
  @AutoMap()
  verticalBalancing?: any;

  @Column({ type: 'jsonb', name: 'horizontal_balancing', nullable: true })
  @Field({
    description: 'Balanceo horizontal',
    nullable: true,
  })
  @AutoMap()
  horizontalBalancing?: any;
}
