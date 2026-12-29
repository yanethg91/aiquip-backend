import { Field, Float, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreateHojaRutaInput {
  @Field(() => String, { nullable: true })
  entityCode?: string;

  @Field(() => String, { nullable: true })
  year?: string;

  @Field(() => String, { nullable: true })
  month?: string;

  @Field(() => String, { nullable: true })
  brigade?: string;

  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}

@InputType()
export class UpdateHojaRutaInput {
  @Field(() => String)
  id: string;

  @Field(() => String, { nullable: true })
  entityCode?: string;

  @Field(() => String, { nullable: true })
  year?: string;

  @Field(() => String, { nullable: true })
  month?: string;

  @Field(() => String, { nullable: true })
  brigade?: string;

  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}

/** Validación de fila de la Hoja de Ruta (RF-EXP-11): todos los valores >= 0. */
export function assertFilasValidas(filas: any): void {
  if (filas == null) return;
  if (!Array.isArray(filas)) throw new Error('data.filas debe ser una lista');
  for (const f of filas) {
    for (const k of ['distTiro', 'viajes', 'produccion', 'tiempoEstacionado', 'tiempoMovimiento', 'tiempoLimpieza', 'kmRecorridos', 'hrasProd']) {
      const v = f?.[k];
      if (v != null && (isNaN(Number(v)) || Number(v) < 0)) {
        throw new Error(`data.filas: ${k} debe ser un número >= 0`);
      }
    }
  }
}

/** Capacidad del vehículo (utilizada para validar la producción declarada). */
export function capacidadMaxima(data: any): number | null {
  const c = Number(data?.vehiculo?.capacidad);
  return c > 0 ? c : null;
}
