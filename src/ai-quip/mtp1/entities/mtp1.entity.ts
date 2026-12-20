import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, Index } from 'typeorm';

export interface YearConsumption {
  year: string;
  monthly: MonthlyConsumption[];
}

export interface MonthlyConsumption {
  month: number;
  consumption: number;
}

export interface MonthlyPlan {
  month: number;
  estimatedConsumption: number;
  utilizationIndex: number;
  consumptionIndex: number;
}

export interface PlannedService {
  serviceCode: string;
  month: number;
  count: number;
}

export interface PendingRG {
  originalDueDate: Date;
  plannedMonth: number;
  reason: string;
}

@ObjectType()
@Entity({ name: 'mtp1_annual_plan' })
@Index(['sigla', 'year'], { unique: true })
@Index(['status'])
export class Mtp1AnnualPlan extends CBaseEntity {
  @Column({ type: 'varchar', length: 20, name: 'sigla' })
  @Field({ description: 'Sigla del equipo' })
  @AutoMap()
  sigla: string;

  @Column({ type: 'varchar', length: 10, name: 'plan_year' })
  @Field({ description: 'Año del plan' })
  @AutoMap()
  planYear: string;

  @Column({ type: 'jsonb', name: 'previous_two_years', nullable: true })
  @Field({
    description: 'Consumos/horas de los dos años anteriores',
    nullable: true,
  })
  @AutoMap()
  previousTwoYears?: YearConsumption[];

  @Column({ type: 'jsonb', name: 'first_semester_current', nullable: true })
  @Field({ description: 'Primer semestre del año en curso', nullable: true })
  @AutoMap()
  firstSemesterCurrent?: MonthlyConsumption[];

  @Column({ type: 'jsonb', name: 'estimated_current_year', nullable: true })
  @Field({ description: 'Estimados del año en curso por mes', nullable: true })
  @AutoMap()
  estimatedCurrentYear?: MonthlyPlan[];

  @Column({ type: 'jsonb', name: 'estimated_plan_year', nullable: true })
  @Field({ description: 'Estimados del año plan por mes', nullable: true })
  @AutoMap()
  estimatedPlanYear?: MonthlyPlan[];

  @Column({ type: 'jsonb', name: 'planned_services', nullable: true })
  @Field({
    description: 'Servicios planificados por tipo y mes',
    nullable: true,
  })
  @AutoMap()
  plannedServices?: PlannedService[];

  @Column({ type: 'jsonb', name: 'pending_rgs', default: [] })
  @Field({
    description: 'RG vencidas pendientes trasladadas al plan',
    nullable: true,
  })
  @AutoMap()
  pendingRGs: PendingRG[];

  @Column({ type: 'varchar', length: 20, default: 'DRAFT', name: 'status' })
  @Field({
    description: 'Estado: DRAFT, APPROVED, EXECUTED',
    defaultValue: 'DRAFT',
  })
  @AutoMap()
  status: 'DRAFT' | 'APPROVED' | 'EXECUTED';

  @Column({ type: 'varchar', length: 100, name: 'approved_by', nullable: true })
  @Field({ description: 'Aprobado por', nullable: true })
  @AutoMap()
  approvedBy?: string;

  @Column({ type: 'date', name: 'approved_date', nullable: true })
  @Field({ description: 'Fecha de aprobación', nullable: true })
  @AutoMap()
  approvedDate?: Date;
}
