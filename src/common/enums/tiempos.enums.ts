import { registerEnumType } from '@nestjs/graphql';

/**
 * RF-EXP-04/05/08/22, RF-MNT-14, RF-BAL-06 — tipado de causales de tiempos
 * no efectivos y claves de interrupción del registro de explotación.
 *
 * Los payloads JSON existentes se leen con compatibilidad hacia atrás: si el
 * payload no trae estas claves, los campos tipados devuelven vacío; si trae
 * claves desconocidas, la validación de create/update las rechaza.
 */

/** Causales de tiempos no efectivos (desagregación del FHE plan, RF-BAL-06). */
export enum CausalTiempos {
  /** Reparación general. */
  RG = 'RG',
  /** Mantenimiento (programado y correctivo). */
  MTO = 'MTO',
  /** Traslado del equipo entre objetos de trabajo. */
  TRAS = 'TRAS',
  /** Causas organizativas del propio taller/empresa. */
  ORG = 'ORG',
  /** Otras causales no clasificadas. */
  OTROS = 'OTROS',
}

/** Claves de interrupción del registro diario de explotación (C-32A). */
export enum ClaveInterrupcion {
  /** Rotura / avería del equipo. */
  ROT = 'ROT',
  /** Lluvia (condición climática). */
  LL = 'LL',
  /** Falta de transporte. */
  FT = 'FT',
  /** Falta de operario. */
  FO = 'FO',
  /** Espera de taller (repuestos o servicios). */
  ESP_T = 'ESP_T',
  /** Otra causa de interrupción. */
  OC = 'OC',
}

registerEnumType(CausalTiempos, { name: 'CausalTiempos' });
registerEnumType(ClaveInterrupcion, { name: 'ClaveInterrupcion' });

const CAUSALES = new Set<string>(Object.values(CausalTiempos));
const CLAVES = new Set<string>(Object.values(ClaveInterrupcion));

/** Lanza error si alguna causal no es una clave válida del enum. */
export function assertCausalesValidas(lista: any[], contexto = 'causalesTiempos'): void {
  if (!Array.isArray(lista)) return;
  for (const item of lista) {
    const causal = String(item?.causal ?? '').toUpperCase();
    if (!CAUSALES.has(causal)) {
      throw new Error(
        `${contexto}: causal inválida "${item?.causal}" (válidas: ${[...CAUSALES].join(', ')})`,
      );
    }
    const horas = Number(item?.horas ?? 0);
    if (isNaN(horas) || horas < 0) {
      throw new Error(`${contexto}: las horas deben ser >= 0`);
    }
  }
}

/** Lanza error si alguna interrupción no es una clave válida del enum. */
export function assertInterrupcionesValidas(lista: any[], contexto = 'interrupciones'): void {
  if (!Array.isArray(lista)) return;
  for (const item of lista) {
    // "ESP.T" en los formularios se normaliza a ESP_T
    const clave = String(item?.clave ?? '').toUpperCase().replace('.', '_');
    if (!CLAVES.has(clave)) {
      throw new Error(
        `${contexto}: clave inválida "${item?.clave}" (válidas: ROT, LL, FT, FO, ESP.T, OC)`,
      );
    }
    const horas = Number(item?.horas ?? 0);
    if (isNaN(horas) || horas < 0) {
      throw new Error(`${contexto}: las horas deben ser >= 0`);
    }
  }
}
