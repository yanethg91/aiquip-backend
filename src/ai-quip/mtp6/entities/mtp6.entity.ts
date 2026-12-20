import { AutoMap } from '@automapper/classes';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, Index } from 'typeorm';

export interface CycleService {
  order: number;
  serviceCode: string;
  serviceName: string;
  targetAccumulated: number;
  intervalFromPrevious: number;
  isLubrication: boolean;
  isMaintenance: boolean;
  isRG: boolean;
  coincidentServices: string[];
}

@ObjectType()
@Entity({ name: 'mtp6_daily_control' })
@Index(['sigla', 'date'], { unique: true })
@Index(['sigla', 'year', 'semester'])
export class Mtp6DailyControl extends CBaseEntity {
  @Column({ type: 'varchar', length: 20, name: 'sigla' })
  @Field({ description: 'Sigla del equipo' })
  @AutoMap()
  sigla: string;

  @Column({ type: 'date', name: 'record_date' })
  @Field({ description: 'Fecha del registro' })
  @AutoMap()
  date: Date;

  @Column({ type: 'varchar', length: 10, name: 'year' })
  @Field({ description: 'Año' })
  @AutoMap()
  year: string;

  @Column({ type: 'varchar', length: 10, name: 'semester' })
  @Field({ description: 'Semestre: 1 o 2' })
  @AutoMap()
  semester: '1' | '2';

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    name: 'daily_consumption',
    default: 0,
  })
  @Field(() => Int, {
    description: 'Consumo diario (litros u horas)',
    defaultValue: 0,
  })
  @AutoMap()
  dailyConsumption: number;

  @Column({ type: 'varchar', length: 20, name: 'consumption_source' })
  @Field({ description: 'Fuente: MTP11, AB9, C30, HOURS_REPORT' })
  @AutoMap()
  consumptionSource: 'MTP11' | 'AB9' | 'C30' | 'HOURS_REPORT';

  @Column({
    type: 'decimal',
    precision: 12,
    scale: 2,
    name: 'accumulated_since_last_mtl',
    default: 0,
  })
  @Field(() => Int, {
    description: 'Acumulado desde último MTL',
    defaultValue: 0,
  })
  @AutoMap()
  accumulatedSinceLastMTL: number;

  @Column({
    type: 'decimal',
    precision: 12,
    scale: 2,
    name: 'monthly_total',
    default: 0,
  })
  @Field(() => Int, { description: 'Total mensual', defaultValue: 0 })
  @AutoMap()
  monthlyTotal: number;

  @Column({ type: 'jsonb', name: 'cycle_services', nullable: true })
  @Field({
    description: 'Servicios programados en el ciclo semestral',
    nullable: true,
  })
  @AutoMap()
  cycleServices?: CycleService[];

  @Column({
    type: 'varchar',
    length: 50,
    name: 'executed_service_code',
    nullable: true,
  })
  @Field({
    description: 'Código del servicio ejecutado ese día',
    nullable: true,
  })
  @AutoMap()
  executedServiceCode?: string;

  @Column({ type: 'date', name: 'execution_date', nullable: true })
  @Field({ description: 'Fecha de ejecución del servicio', nullable: true })
  @AutoMap()
  executionDate?: Date;

  @Column({ default: false, name: 'accumulated_reset' })
  @Field({
    description: 'True si se reinició acumulado tras MTL',
    defaultValue: false,
  })
  @AutoMap()
  accumulatedReset: boolean;

  @Column({
    type: 'decimal',
    precision: 12,
    scale: 2,
    name: 'accumulated_for_rg',
    default: 0,
  })
  @Field(() => Int, {
    description: 'Acumulado para RG (desde última RG o puesta en marcha)',
    defaultValue: 0,
  })
  @AutoMap()
  accumulatedForRG: number;

  @Column({ type: 'varchar', length: 10, name: 'rg_semester' })
  @Field({ description: 'Semestre actual para RG' })
  @AutoMap()
  rgSemester: string;
}
