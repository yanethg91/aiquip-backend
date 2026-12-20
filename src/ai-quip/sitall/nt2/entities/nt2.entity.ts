import { AutoMap } from '@automapper/classes';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, Index } from 'typeorm';

export interface LaborRecord {
  workerId: number;
  workerName: string;
  task: string;
  normHours: number;
  actualHours: number;
  hourlyRate: number;
  cost: number;
}

export interface MaterialRecord {
  code: string;
  description: string;
  quantity: number;
  officialPrice: number;
  total: number;
}

export interface WorkshopTimeRecord {
  date: Date;
  startTime: string;
  endTime: string;
  activity: string;
  hours: number;
  interruptions: InterruptionRecord[];
}

export interface InterruptionRecord {
  startTime: string;
  endTime: string;
  cause: string;
  hoursLost: number;
}

@ObjectType()
@Entity({ name: 'sitall_nt2_work_order' })
@Index(['workOrderNumber'], { unique: true })
@Index(['sigla', 'startDate'])
@Index(['status'])
export class Nt2WorkOrder extends CBaseEntity {
  @Column({
    type: 'varchar',
    length: 50,
    name: 'work_order_number',
    unique: true,
  })
  @Field({ description: 'Número de orden de trabajo' })
  @AutoMap()
  workOrderNumber: string;

  @Column({ type: 'varchar', length: 20, name: 'sigla' })
  @Field({ description: 'Sigla del equipo' })
  @AutoMap()
  sigla: string;

  @Column({ type: 'varchar', length: 100, name: 'workshop' })
  @Field({ description: 'Taller' })
  @AutoMap()
  workshop: string;

  @Column({ type: 'date', name: 'start_date' })
  @Field({ description: 'Fecha de inicio' })
  @AutoMap()
  startDate: Date;

  @Column({ type: 'date', name: 'end_date', nullable: true })
  @Field({ description: 'Fecha de fin', nullable: true })
  @AutoMap()
  endDate?: Date;

  @Column({ type: 'text', name: 'requested_work' })
  @Field({ description: 'Trabajo solicitado' })
  @AutoMap()
  requestedWork: string;

  @Column({ type: 'text', name: 'technical_conclusions', nullable: true })
  @Field({ description: 'Conclusiones técnicas', nullable: true })
  @AutoMap()
  technicalConclusions?: string;

  @Column({ type: 'jsonb', name: 'labors', default: [] })
  @Field({ description: 'Labores por trabajador', nullable: true })
  @AutoMap()
  labors: LaborRecord[];

  @Column({ type: 'jsonb', name: 'materials', default: [] })
  @Field({
    description: 'Materiales y piezas con precios oficiales',
    nullable: true,
  })
  @AutoMap()
  materials: MaterialRecord[];

  @Column({ type: 'jsonb', name: 'workshop_times', default: [] })
  @Field({ description: 'Tiempos de taller desglosados', nullable: true })
  @AutoMap()
  workshopTimes: WorkshopTimeRecord[];

  @Column({
    type: 'decimal',
    precision: 14,
    scale: 2,
    default: 0,
    name: 'labor_cost',
  })
  @Field(() => Int, { description: 'Costo de mano de obra', defaultValue: 0 })
  @AutoMap()
  laborCost: number;

  @Column({
    type: 'decimal',
    precision: 14,
    scale: 2,
    default: 0,
    name: 'materials_cost',
  })
  @Field(() => Int, { description: 'Costo de materiales', defaultValue: 0 })
  @AutoMap()
  materialsCost: number;

  @Column({
    type: 'decimal',
    precision: 14,
    scale: 2,
    default: 0,
    name: 'workshop_overhead_cost',
  })
  @Field(() => Int, {
    description: 'Costo overhead del taller',
    defaultValue: 0,
  })
  @AutoMap()
  workshopOverheadCost: number;

  @Column({
    type: 'decimal',
    precision: 14,
    scale: 2,
    default: 0,
    name: 'total_cost',
  })
  @Field(() => Int, { description: 'Costo total', defaultValue: 0 })
  @AutoMap()
  totalCost: number;

  @Column({ type: 'varchar', length: 20, default: 'OPEN', name: 'status' })
  @Field({
    description: 'Estado: OPEN, IN_PROCESS, FINISHED, INVOICED',
    defaultValue: 'OPEN',
  })
  @AutoMap()
  status: 'OPEN' | 'IN_PROCESS' | 'FINISHED' | 'INVOICED';
}
