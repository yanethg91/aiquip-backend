import { Field, Float, Int, ObjectType } from '@nestjs/graphql';

/**
 * RF-BAL-02/03/08/09/10 — tipos calculados del Modelo 1 (C-39-01 capacidad
 * real). Cada fila es una marca-modelo con las columnas oficiales C8..C23 y
 * el servicio recalcula C10 (parque activo) y los totales en cada consulta.
 */
@ObjectType('BalanceModel1Row')
export class BalanceModel1Row {
  @Field(() => String, { nullable: true })
  marcaModelo: string;

  /** C8: inventario total actual. */
  @Field(() => Float, { nullable: true })
  inventarioTotal: number;

  /** C9: inventario paralizado. */
  @Field(() => Float, { nullable: true })
  paralizado: number;

  /** C10: parque activo = C8 - C9 (recalculado). */
  @Field(() => Float, { nullable: true })
  activo: number;

  /** C11: cantidad de MB año base. */
  @Field(() => Float, { nullable: true })
  mbBase: number;

  /** C12: valor del inventario año base. */
  @Field(() => Float, { nullable: true })
  valorInventarioBase: number;

  /** C13: sobrantes (S). */
  @Field(() => Float, { nullable: true })
  sobrantes: number;

  /** C14: propuesta de bajas (B). */
  @Field(() => Float, { nullable: true })
  bajas: number;

  /** C15: reposición (R). */
  @Field(() => Float, { nullable: true })
  reposicion: number;

  /** C16: ampliación (A). */
  @Field(() => Float, { nullable: true })
  ampliacion: number;

  /** C17: parque total necesario año plan. */
  @Field(() => Float, { nullable: true })
  necesarioPlan: number;

  /** C18: parque a reparar año plan. */
  @Field(() => Float, { nullable: true })
  aRepararPlan: number;

  /** C23: valor del inventario año plan. */
  @Field(() => Float, { nullable: true })
  valorInventarioPlan: number;
}

@ObjectType('BalanceEdadRango')
export class BalanceEdadRango {
  /** Rango de edad, p. ej. "0-3", "4-7", "8+". */
  @Field(() => String)
  rango: string;

  /** Cantidad de equipos del inventario actual (C8) en el rango. */
  @Field(() => Float)
  cantidad: number;
}

@ObjectType('BalanceModel1Totals')
export class BalanceModel1Totals {
  @Field(() => String)
  year: string;

  @Field(() => String, { nullable: true })
  entidad: string;

  /** Filas por marca-modelo leídas del payload (data.parque). */
  @Field(() => [BalanceModel1Row], { nullable: 'items' })
  filas: BalanceModel1Row[];

  /** Fila de totales (suma de C8..C23). */
  @Field(() => BalanceModel1Row)
  total: BalanceModel1Row;

  /** C19-C20: distribución por rango de edades del motor. */
  @Field(() => [BalanceEdadRango], { nullable: 'items' })
  edadesMotor: BalanceEdadRango[];

  /** C21-C22: distribución por rango de edades del equipo. */
  @Field(() => [BalanceEdadRango], { nullable: 'items' })
  edadesEquipo: BalanceEdadRango[];

  /** Observaciones del cálculo (payloads sin columnas de parque, etc.). */
  @Field(() => [String], { nullable: 'items' })
  avisos: string[];
}

/**
 * RF-BAL-04/05/06/07/11 — fila calculada del Modelo 2 (C-39-02 indicadores
 * generales) con la columna Año Base, la proyección del Año Plan, la
 * diferencia (plan - base) y la relación (plan / base × 100).
 */
@ObjectType('BalanceModel2Fila')
export class BalanceModel2Fila {
  /** Número de fila oficial del Modelo 2. */
  @Field(() => Int)
  numero: number;

  /** Nombre del indicador. */
  @Field(() => String)
  indicador: string;

  /** Unidad de medida. */
  @Field(() => String, { nullable: true })
  um: string;

  /** Columna 5: valor del año base (null si no se conoce). */
  @Field(() => Float, { nullable: true })
  base: number;

  /** Columna 6: valor proyectado del año plan (null si no se puede calcular). */
  @Field(() => Float, { nullable: true })
  plan: number;

  /** Columna 7: diferencia = plan - base. */
  @Field(() => Float, { nullable: true })
  diferencia: number;

  /** Columna 8: relación = plan / base × 100. */
  @Field(() => Float, { nullable: true })
  relacionPct: number;

  /** Fórmula aplicada para el año plan (documentación del cálculo). */
  @Field(() => String, { nullable: true })
  formula: string;
}

@ObjectType('BalanceCausalPlan')
export class BalanceCausalPlan {
  /** Código de la causal (MTP, RG, ROT, FO, LL, OC o causales del fhePlan). */
  @Field(() => String)
  causal: string;

  /** Porcentaje proyectado del FHE (0..100). */
  @Field(() => Float, { nullable: true })
  porcentaje: number;

  /** Horas del año plan = FHE plan × porcentaje. */
  @Field(() => Float, { nullable: true })
  horas: number;
}

/**
 * RF-BAL-04/05/06/07/11 — proyección del Modelo 2 para el año plan:
 * filas de indicadores, disponibilidad técnica (fila 24) y vínculo con el
 * balance-mechanization (fila 32 VM y fila 33 grado de mecanización).
 */
@ObjectType('BalanceModel2Projection')
export class BalanceModel2Projection {
  @Field(() => String)
  year: string;

  @Field(() => String, { nullable: true })
  entidad: string;

  @Field(() => [BalanceModel2Fila], { nullable: 'items' })
  filas: BalanceModel2Fila[];

  /** Fila 24: disponibilidad técnica = 100 - (%MTP + %RG + %ROT). */
  @Field(() => Float, { nullable: true })
  disponibilidadTecnicaPct: number;

  /** Fila 9 del año plan: máquinas básicas del parque necesario (C17). */
  @Field(() => Float, { nullable: true })
  totalMaquinasBasicas: number;

  /** RF-BAL-04: MB teóricas = VP plan / EEMB plan (cruce con C17). */
  @Field(() => Float, { nullable: true })
  maquinasBasicasCalculadas: number;

  /** Fila 32: valor de los trabajos mecanizados (balance-mechanization). */
  @Field(() => Float, { nullable: true })
  valorMecanizado: number;

  /** Fila 33: grado de mecanización = VM / VP × 100. */
  @Field(() => Float, { nullable: true })
  gradoMecanizacionPct: number;

  /** Desagregación del FHE plan por causales (horas). */
  @Field(() => [BalanceCausalPlan], { nullable: 'items' })
  causales: BalanceCausalPlan[];

  /** Avisos de cálculo (datos base ausentes, supuestos aplicados). */
  @Field(() => [String], { nullable: 'items' })
  avisos: string[];
}

/**
 * RF-BAL-14 — resultado de una validación cruzada V1..V4 entre el Modelo 1
 * (fila de totales) y el Modelo 2 (filas 2 y 9).
 */
@ObjectType('BalanceCrossValidation')
export class BalanceCrossValidation {
  /** Código de la validación: V1..V4. */
  @Field(() => String)
  codigo: string;

  @Field(() => String)
  descripcion: string;

  /** Valor leído del Modelo 1. */
  @Field(() => Float, { nullable: true })
  modelo1: number;

  /** Valor leído del Modelo 2. */
  @Field(() => Float, { nullable: true })
  modelo2: number;

  /** |modelo1 - modelo2| <= tolerancia (o ambos ausentes). */
  @Field(() => Boolean)
  ok: boolean;

  @Field(() => String, { nullable: true })
  detalle: string;
}

@ObjectType('BalanceValidationsResult')
export class BalanceValidationsResult {
  @Field(() => String)
  year: string;

  @Field(() => String, { nullable: true })
  entidad: string;

  @Field(() => [BalanceCrossValidation], { nullable: 'items' })
  validaciones: BalanceCrossValidation[];

  @Field(() => Boolean)
  allOk: boolean;
}

@ObjectType('BalanceFreezeState')
export class BalanceFreezeState {
  @Field(() => Boolean)
  frozen: boolean;

  @Field(() => String)
  year: string;

  @Field(() => String, { nullable: true })
  entidad: string;

  /** Instante del congelado (ISO-8601) si está congelado. */
  @Field(() => String, { nullable: true })
  frozenAt: string;

  @Field(() => String, { nullable: true })
  motivo: string;
}
