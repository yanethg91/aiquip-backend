import { Field, ID, ObjectType } from '@nestjs/graphql';
import { Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

/**
 * RF-INV-07: vinculación dedicada de un dispositivo GPS a un equipo del inventario.
 *
 * Un GPS puede estar desvinculado (dateTo nulo = vínculo activo) y luego
 * trasladado a otro equipo cerrando la fecha `dateTo`. Se garantiza unicidad
 * de vínculo activo por número de GPS y por equipo en el servicio.
 */
@ObjectType('InvGpsLink')
@Entity({ name: 'inv_gps_links' })
@Index(['equipmentId', 'dateTo'])
@Index(['gpsNumber', 'dateTo'])
export class InvGpsLink {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  /** Id del equipo del inventario (inv_equipments.id) al que se vincula el GPS. */
  @Column('text')
  @Field(() => String)
  equipmentId: string;

  /** Número del dispositivo GPS dedicado al equipo. */
  @Column('text')
  @Field(() => String)
  gpsNumber: string;

  /** Fecha de inicio de la vinculación (ISO yyyy-mm-dd). */
  @Column('text')
  @Field(() => String)
  dateFrom: string;

  /** Fecha fin de la vinculación; nulo mientras el vínculo esté activo. */
  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  dateTo: string;

  /** Observaciones de la vinculación (instalación, traslado, motivo). */
  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  notes: string;
}
