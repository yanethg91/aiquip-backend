import { Field, Float, ID, Int, ObjectType } from '@nestjs/graphql';
import { Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

/**
 * RF-EXP-12: registro diario de kilómetros recorridos por equipo.
 *
 * Fuente de MTP-6 (bitácora de explotación) y de las tarifas por km.
 * Cuando la operación es transporte, se registran además viajes y capacidad
 * para alimentar el C-33 (producción de transporte = viajes x capacidad).
 * El acumulado del mes NO se guarda: se recalcula con la query
 * `kmAcumuladoMes` como suma de los registros diarios del mes.
 */
@ObjectType('KmRecord')
@Entity({ name: 'km_records' })
@Index(['equipmentId', 'year', 'month'])
export class KmRecord {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  /** Id del equipo (inv_equipments.id) que recorre los km. */
  @Column('text')
  @Field(() => String)
  equipmentId: string;

  /** Fecha del registro (ISO yyyy-mm-dd). */
  @Column('text')
  @Field(() => String)
  date: string;

  /** Año de explotación (yyyy), derivado de date. */
  @Column('text')
  @Field(() => String)
  year: string;

  /** Mes de explotación (1-12), derivado de date. */
  @Column('text')
  @Field(() => String)
  month: string;

  /** Km recorridos en el día; debe ser >= 0. */
  @Column('real', { default: 0 })
  @Field(() => Float)
  kmDia: number;

  /** Viajes realizados en el día (solo operación de transporte). */
  @Column('real', { nullable: true })
  @Field(() => Float, { nullable: true })
  tripCount: number;

  /** Capacidad por viaje en t (solo operación de transporte). */
  @Column('real', { nullable: true })
  @Field(() => Float, { nullable: true })
  capacityTons: number;

  /** Orden de trabajo C-32A asociada al registro del día (opcional). */
  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  workOrderId: string;

  /** Observaciones de la jornada (ruta, condiciones). */
  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  notes: string;
}

/** RF-EXP-12: acumulado mensual recalculable por equipo. */
@ObjectType('KmAcumuladoMes')
export class KmAcumuladoMes {
  @Field(() => String)
  equipmentId: string;

  @Field(() => String)
  year: string;

  @Field(() => String)
  month: string;

  /** Suma de kmDia de todos los registros del mes (recalculable). */
  @Field(() => Float)
  kmAcumuladoMes: number;

  /** Días con registro en el mes. */
  @Field(() => Int)
  diasRegistrados: number;
}

/** RF-EXP-12: producción de transporte por equipo para el C-33 (viajes x capacidad). */
@ObjectType('KmTransportC33')
export class KmTransportC33 {
  @Field(() => String)
  equipmentId: string;

  @Field(() => String)
  year: string;

  @Field(() => String)
  month: string;

  @Field(() => Float, { nullable: true })
  totalViajes: number;

  @Field(() => Float, { nullable: true })
  totalKm: number;

  /** Producción de transporte del mes = SUM(viajes x capacidad). */
  @Field(() => Float, { nullable: true })
  produccionT: number;
}
