import { Field, Float, ID, Int, ObjectType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

/** RF-EXP-11: fila diaria de la Hoja de Ruta de transporte. */
@ObjectType('HojaRutaFila')
export class HojaRutaFilaDTO {
  @Field(() => String, { nullable: true })
  descripcion: string;

  /** Distancia de tiro (km) del recorrido. */
  @Field(() => Float, { nullable: true })
  distTiro: number;

  @Field(() => Float, { nullable: true })
  viajes: number;

  /** Producción del día (t según capacidad del vehículo). */
  @Field(() => Float, { nullable: true })
  produccion: number;

  /** Tiempo estacionado (h). */
  @Field(() => Float, { nullable: true })
  tiempoEstacionado: number;

  /** Tiempo de movimiento (h). */
  @Field(() => Float, { nullable: true })
  tiempoMovimiento: number;

  /** Tiempo de limpieza (h). */
  @Field(() => Float, { nullable: true })
  tiempoLimpieza: number;

  @Field(() => Float, { nullable: true })
  kmRecorridos: number;

  /** Horas productivas (h). */
  @Field(() => Float, { nullable: true })
  hrasProd: number;
}

/** Identificación del vehículo en la Hoja de Ruta (encabezado). */
@ObjectType('HojaRutaVehiculo')
export class HojaRutaVehiculoDTO {
  @Field(() => String, { nullable: true })
  numero: string;

  @Field(() => String, { nullable: true })
  tipo: string;

  @Field(() => String, { nullable: true })
  marca: string;

  @Field(() => Float, { nullable: true })
  capacidad: number;

  @Field(() => String, { nullable: true })
  chapa: string;
}

/**
 * RF-EXP-11: Hoja de Ruta de transporte (cuadros I-IV).
 * Payload: data.vehiculo { numero, tipo, marca, capacidad, chapa } y
 * data.filas[] con la forma HojaRutaFilaDTO (compatibilidad hacia atrás:
 * data.viajes | data.registros también se aceptan como listas).
 */
@ObjectType('HojaRuta')
@Entity({ name: 'hoja_ruta' })
export class HojaRuta {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  entityCode: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  year: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  month: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  brigade: string;

  @Column('json', { nullable: true })
  @Field(() => GraphQLJSON, { nullable: true })
  data: any;

  @Field(() => HojaRutaVehiculoDTO, { nullable: true })
  get vehiculo(): HojaRutaVehiculoDTO | null {
    const v = this.data?.vehiculo ?? null;
    if (!v || typeof v !== 'object') return null;
    return {
      numero: v.numero ?? null,
      tipo: v.tipo ?? null,
      marca: v.marca ?? null,
      capacidad: v.capacidad != null && !isNaN(Number(v.capacidad)) ? Number(v.capacidad) : null,
      chapa: v.chapa ?? null,
    };
  }

  @Field(() => [HojaRutaFilaDTO], { nullable: 'items' })
  get filas(): HojaRutaFilaDTO[] {
    for (const k of ['filas', 'viajes', 'registros']) {
      if (Array.isArray(this.data?.[k])) return this.data[k];
    }
    return [];
  }
}

/** Recuento de filas del informe (utilidad GraphQL). */
@ObjectType('HojaRutaConteo')
export class HojaRutaConteo {
  @Field(() => Int)
  filas: number;
}
