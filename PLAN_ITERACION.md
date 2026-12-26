# Definición de iteración — feat/tipado-causales-fhe-exp

**Tipo:** feat · **Ámbito:** backend · **Base de integración:** `main`
**Requisitos cubiertos:** RF-EXP-04, RF-EXP-05, RF-EXP-08, RF-EXP-22, RF-MNT-14, RF-BAL-06 (parciales)
**Estado:** DEFINIDA — pendiente de programar (esta rama parte sin cambios funcionales)

## Objetivo
Tipar claves y acumuladores que hoy viven en payloads JSON: causales RG/MTO/TRAS, interrupciones ROT/LL/FT/FO/ESP.T/OC, FHE diario y desagregación del plan.

## Alcance técnico
- Backend: enums compartidos en `common/` (`CausalTiempos`, `ClaveInterrupcion`) y campos
  tipados en `work-order-c32a` (operaciones con tiempos por causal y lista de interrupciones).
- `production-c33`/`utilization-c34`: FHE diario y acumulado como campos calculados consultables.
- `form-126-204`: variante `-01` trimestral acumulada (RF-EXP-22).
- `mtp11`: combustible diario de la libreta como campos tipados (RF-MNT-14).
- `balance-model2`: desagregación del FHE plan por causales (RF-BAL-06).
- Migración: los payloads JSON existentes se leen con compatibilidad hacia atrás.

## Criterios de aceptación
1. Campos tipados visibles en el schema GraphQL con validación de claves.
2. Cero regresión: suite QA 113 ítems en verde (payloads antiguos siguen leyéndose).
3. ≥3 pruebas API nuevas (causales, interrupciones, FHE) en verde.

## Convenciones
- Commits (Conventional Commits, español): `feat: descripción corta en presente`.
- Cambios exclusivamente en esta rama; integración vía Pull Request hacia `main`.
- Prohibido push directo a `main`; la rama se elimina tras el merge.
- Toda prueba de la suite QA (113 ítems) debe permanecer en verde antes del merge.
