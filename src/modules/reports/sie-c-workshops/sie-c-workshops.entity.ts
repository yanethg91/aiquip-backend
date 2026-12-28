import { Field, ID, Int, ObjectType, registerEnumType } from '@nestjs/graphql';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

/**
 * RF-REP-12: clasificación de talleres del informe estatal SIE-C.
 *
 * Las categorías B, BC y C corresponden a la clasificación estatal de
 * talleres por capacidad tecnológica (estadística SIE-C, cuadros semestrales).
 */
export enum WorkshopCategory {
  B = 'B',
  BC = 'BC',
  C = 'C',
}
registerEnumType(WorkshopCategory, { name: 'WorkshopCategory' });

@ObjectType('SieCWorkshop')
@Entity({ name: 'sie_c_workshops' })
export class SieCWorkshop {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  /** Nombre del taller tal como aparece en NT-1 (data.recepcion.taller). */
  @Column('text', { unique: true })
  @Field(() => String)
  taller: string;

  /** Código de entidad / UEB al que pertenece el taller. */
  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  entityCode: string;

  /** Categoría estatal del taller: B, BC o C. */
  @Column('text', { default: 'C' })
  @Field(() => WorkshopCategory)
  categoria: WorkshopCategory;

  /** Observaciones de la clasificación. */
  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  notes: string;
}

/** Cuadro SIE-C por categoría de taller (agregados del semestre). */
@ObjectType('SieCCuadro')
export class SieCCuadro {
  @Field(() => WorkshopCategory)
  categoria: WorkshopCategory;

  /** Entradas al taller (NT-1 recepciones del semestre). */
  @Field(() => Int)
  entradas: number;

  /** Salidas con trabajo ejecutado (NT-3 registros del semestre). */
  @Field(() => Int)
  salidas: number;

  /** Equipos distintos atendidos por talleres de la categoría. */
  @Field(() => Int)
  equipos: number;

  /** Tiempo promedio en taller en días (entrada NT-1 -> salida T-4). */
  @Field(() => Int, { nullable: true })
  tiempoPromedioEnTallerDias: number;

  /** Nombres de talleres de la categoría con actividad en el semestre. */
  @Field(() => [String], { nullable: 'items' })
  talleres: string[];
}

/** Informe SIE-C completo de un semestre. */
@ObjectType('SieCReport')
export class SieCReport {
  @Field(() => String)
  year: string;

  @Field(() => Int)
  semestre: number;

  @Field(() => [SieCCuadro], { nullable: 'items' })
  cuadros: SieCCuadro[];

  @Field(() => Int)
  totalEntradas: number;

  @Field(() => Int)
  totalSalidas: number;
}
