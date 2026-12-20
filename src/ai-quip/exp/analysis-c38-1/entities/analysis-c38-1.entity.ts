import { AutoMap } from '@automapper/classes';
import { Field, Float, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity } from 'typeorm';

@ObjectType()
@Entity({ name: 'exp_analysis_c38_1' })
export class AnalysisC38_1 extends CBaseEntity {
  @Column({ type: 'varchar', length: 10, name: 'year' })
  @Field({ description: 'Año', nullable: false })
  @AutoMap()
  year: string;

  @Column({ type: 'varchar', length: 10, name: 'month' })
  @Field({ description: 'Mes', nullable: false })
  @AutoMap()
  month: string;

  @Column({ type: 'float', name: 'gross_hourly_fund', default: 0 })
  @Field(() => Float, {
    description: 'Fondo horario bruto',
    defaultValue: 0,
  })
  @AutoMap()
  grossHourlyFund: number;

  @Column({ type: 'float', name: 'fhe', default: 0 })
  @Field(() => Float, { description: 'FHE', defaultValue: 0 })
  @AutoMap()
  fhe: number;

  @Column({ type: 'float', name: 'productive_hours', default: 0 })
  @Field(() => Float, {
    description: 'Horas productivas',
    defaultValue: 0,
  })
  @AutoMap()
  productiveHours: number;

  @Column({ type: 'float', name: 'other_productive_times', default: 0 })
  @Field(() => Float, {
    description: 'Otros tiempos productivos',
    defaultValue: 0,
  })
  @AutoMap()
  otherProductiveTimes: number;

  @Column({ type: 'float', name: 'rg', default: 0 })
  @Field(() => Float, { description: 'Interrupción RG', defaultValue: 0 })
  @AutoMap()
  rg: number;

  @Column({ type: 'float', name: 'mto', default: 0 })
  @Field(() => Float, { description: 'Interrupción MTO', defaultValue: 0 })
  @AutoMap()
  mto: number;

  @Column({ type: 'jsonb', name: 'interruptions', nullable: true })
  @Field({
    description: 'Interrupciones con claves oficiales',
    nullable: true,
  })
  @AutoMap()
  interruptions?: any;
}
