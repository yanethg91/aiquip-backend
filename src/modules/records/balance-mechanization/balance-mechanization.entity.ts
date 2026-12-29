import { Field, Float, ID, Int, ObjectType } from '@nestjs/graphql';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

/**
 * RF-BAL-12: informe de trabajos mecanizados y grado de mecanización
 * del balance anual (C-39-03 tecnológico).
 *
 * El informe se crea por año y UEB (entityCode) con una línea por actividad
 * de trabajo: unidades de trabajo mecanizadas (UT mec) y manuales (UT man).
 * El grado de mecanización se calcula como UT mec / UT total y nunca se
 * almacena: se recalcula en las queries para garantizar consistencia.
 */
@ObjectType('MechanizationLine')
export class MechanizationLine {
  @Field(() => String)
  actividad: string;

  /** Unidades de trabajo mecanizadas de la actividad (ha, t, m3...). */
  @Field(() => Float)
  utMecanizada: number;

  /** Unidades de trabajo manuales de la actividad. */
  @Field(() => Float)
  utManual: number;

  /** UT total de la actividad = mec + man. */
  @Field(() => Float)
  utTotal: number;

  /** Grado de mecanización de la actividad = UT mec / UT total (0..1). */
  @Field(() => Float, { nullable: true })
  gradoMecanizacion: number;

  /** Valor de la actividad ejecutada mecanizadamente (pesos, certificaciones de obras, RF-BAL-12). */
  @Field(() => Float, { nullable: true })
  valorMecanizado?: number;
}

@ObjectType('BalanceMechanization')
@Entity({ name: 'balance_mechanization' })
export class BalanceMechanization {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  /** Código de entidad / UEB del informe. */
  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  entityCode: string;

  /** Año del balance (yyyy). */
  @Column('text')
  @Field(() => String)
  year: string;

  /** Líneas por actividad: [{ actividad, utMecanizada, utManual }]. */
  @Column('json', { nullable: true })
  @Field(() => [MechanizationLine], { nullable: 'items' })
  activities: MechanizationLine[];

  /** Observaciones del informe (fuente de datos, condiciones). */
  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  notes: string;
}

/** Totales calculados del informe (nunca almacenados, siempre recalculados). */
@ObjectType('MechanizationSummary')
export class MechanizationSummary {
  @Field(() => String, { nullable: true })
  balanceId: string;

  @Field(() => String, { nullable: true })
  entityCode: string;

  @Field(() => String)
  year: string;

  @Field(() => Int)
  totalActividades: number;

  @Field(() => Float)
  totalUTMecanizada: number;

  @Field(() => Float)
  totalUTManual: number;

  @Field(() => Float)
  totalUT: number;

  /** Grado de mecanización global = UT mec / UT total (0..1). */
  @Field(() => Float, { nullable: true })
  gradoMecanizacion: number;

  /** Grado en porcentaje (0..100). */
  @Field(() => Float, { nullable: true })
  gradoMecanizacionPct: number;

  /** Valor de los trabajos mecanizados del informe/año en pesos (fila 32 del Modelo 2, RF-BAL-12). */
  @Field(() => Float, { nullable: true })
  valorMecanizadoTotal?: number;
}
