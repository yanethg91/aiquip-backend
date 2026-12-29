<<<<<<< HEAD
# Definición de iteración — feat/rep-12-siec-talleres

**Tipo:** feat · **Ámbito:** backend · **Base de integración:** `main`
**Requisitos cubiertos:** RF-REP-12 (P1)
**Estado:** DEFINIDA — pendiente de programar (esta rama parte sin cambios funcionales)

## Objetivo
Estadística de talleres por categoría B/BC/C para el informe estatal SIE-C.

## Alcance técnico
- Backend: nuevo submódulo `reports/sie-c-workshops`: clasificación de talleres (B/BC/C),
  agregados de entradas/salidas/tiempo en taller desde NT-1/NT-3 y T-4,
  y query `sieCReport(año, semestre)` con la estructura de cuadros SIE-C.
- Exportable a Excel/PDF con el generador existente de `reports/`.

## Criterios de aceptación
1. Cuadros SIE-C generados por semestre con datos de taller reales.
2. Exportación Excel/PDF disponible desde el generador de reportes.
=======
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
>>>>>>> origin/feat/bal-12-trabajos-mecanizados
3. ≥2 pruebas API nuevas en verde.

## Convenciones
- Commits (Conventional Commits, español): `feat: descripción corta en presente`.
- Cambios exclusivamente en esta rama; integración vía Pull Request hacia `main`.
- Prohibido push directo a `main`; la rama se elimina tras el merge.
- Toda prueba de la suite QA (113 ítems) debe permanecer en verde antes del merge.
