# Definición de iteración — feat/bal-12-trabajos-mecanizados

**Tipo:** feat · **Ámbito:** backend · **Base de integración:** `main`
**Requisitos cubiertos:** RF-BAL-12 (P1)
**Estado:** DEFINIDA — pendiente de programar (esta rama parte sin cambios funcionales)

## Objetivo
Informe de trabajos mecanizados y grado de mecanización para el balance anual.

## Alcance técnico
- Backend: nuevo submódulo `records/balance-mechanization` con entity/input/service/resolver
  (patrón `balance-model2`): líneas por actividad, unidades de trabajo mecanizado y manual,
  grado de mecanización = UT mec / UT total.
- Integración con `balance-c39` (C-39-03 tecnológico) y con el tablero (`indicator-dashboard`).

## Criterios de aceptación
1. CRUD del informe por año/UEB con cálculo del grado de mecanización.
2. Consolidación en balance anual y visibilidad en tablero de indicadores.
3. ≥2 pruebas API nuevas en verde.

## Convenciones
- Commits (Conventional Commits, español): `feat: descripción corta en presente`.
- Cambios exclusivamente en esta rama; integración vía Pull Request hacia `main`.
- Prohibido push directo a `main`; la rama se elimina tras el merge.
- Toda prueba de la suite QA (113 ítems) debe permanecer en verde antes del merge.
