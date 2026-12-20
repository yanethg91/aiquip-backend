import { AutoMap } from '@automapper/classes';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, Index } from 'typeorm';

@ObjectType()
@Entity({ name: 'mtp10_warnings' })
@Index(['sigla', 'plannedDate'])
@Index(['workOrderNumber'], { unique: true })
export class Mtp10Warning extends CBaseEntity {
  @Column({ type: 'varchar', length: 20, name: 'sigla' })
  @Field({ description: 'Sigla del equipo' })
  @AutoMap()
  sigla: string;

  @Column({ type: 'varchar', length: 100, name: 'workshop' })
  @Field({ description: 'Taller receptor' })
  @AutoMap()
  workshop: string;

  @Column({ type: 'date', name: 'planned_date' })
  @Field({ description: 'Fecha planificada de ingreso al taller' })
  @AutoMap()
  plannedDate: Date;

  @Column({ type: 'date', name: 'arrival_date', nullable: true })
  @Field({ description: 'Fecha real de llegada al taller', nullable: true })
  @AutoMap()
  arrivalDate?: Date;

  @Column({ type: 'time', name: 'arrival_time', nullable: true })
  @Field({ description: 'Hora de llegada al taller', nullable: true })
  @AutoMap()
  arrivalTime?: string;

  @Column({ type: 'date', name: 'departure_date', nullable: true })
  @Field({ description: 'Fecha real de salida del taller', nullable: true })
  @AutoMap()
  departureDate?: Date;

  @Column({ type: 'time', name: 'departure_time', nullable: true })
  @Field({ description: 'Hora de salida del taller', nullable: true })
  @AutoMap()
  departureTime?: string;

  @Column({ type: 'varchar', length: 50, name: 'work_order_number' })
  @Field({ description: 'Número de orden de trabajo del taller' })
  @AutoMap()
  workOrderNumber: string;

  @Column({ type: 'varchar', length: 20, name: 'service_to_execute' })
  @Field({ description: 'Servicio a ejecutar: MTL, MTPD, REPAIR, BREAKDOWN' })
  @AutoMap()
  serviceToExecute: 'MTL' | 'MTPD' | 'REPAIR' | 'BREAKDOWN';

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    name: 'km_cycle',
    nullable: true,
  })
  @Field(() => Int, {
    description: 'Ciclo en km para transporte',
    nullable: true,
  })
  @AutoMap()
  kmCycle?: number;

  @Column({ type: 'jsonb', name: 'coincident_lubrications', nullable: true })
  @Field({
    description: 'Servicios de lubricación coincidentes (hasta 4 códigos)',
    nullable: true,
  })
  @AutoMap()
  coincidentLubrications?: string[];

  @Column({ type: 'int', name: 'previous_rg_count', nullable: true })
  @Field(() => Int, { description: 'Cantidad de RG previas', nullable: true })
  @AutoMap()
  previousRGCount?: number;

  @Column({
    type: 'decimal',
    precision: 12,
    scale: 2,
    name: 'accumulated_since_last_rg',
    nullable: true,
  })
  @Field(() => Int, {
    description: 'Acumulado desde última RG',
    nullable: true,
  })
  @AutoMap()
  accumulatedSinceLastRG?: number;

  @Column({ type: 'date', name: 'last_rg_date', nullable: true })
  @Field({ description: 'Fecha de la última RG', nullable: true })
  @AutoMap()
  lastRGDate?: Date;

  @Column({ type: 'date', name: 'last_motor_date', nullable: true })
  @Field({ description: 'Fecha del último motor', nullable: true })
  @AutoMap()
  lastMotorDate?: Date;

  @Column({ default: false, name: 'sent_to_enterprise_30_days' })
  @Field({
    description: 'Enviado a empresa con 30 días de antelación',
    defaultValue: false,
  })
  @AutoMap()
  sentToEnterprise30Days: boolean;

  @Column({ type: 'date', name: 'sent_to_enterprise_date', nullable: true })
  @Field({ description: 'Fecha de envío a empresa', nullable: true })
  @AutoMap()
  sentToEnterpriseDate?: Date;

  @Column({ type: 'varchar', length: 20, default: 'PENDING', name: 'status' })
  @Field({
    description: 'Estado: PENDING, SENT, EXECUTED, CANCELLED',
    defaultValue: 'PENDING',
  })
  @AutoMap()
  status: 'PENDING' | 'SENT' | 'EXECUTED' | 'CANCELLED';
}
