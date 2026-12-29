# Definición de iteración — feat/bal-calculos-modelos

**Tipo:** feat · **Ámbito:** backend · **Base de integración:** `main`
**Requisitos cubiertos:** RF-BAL-02/03/04/05/07/08/09/10/11/14 (cálculos) + RF-BAL-12 (valor mecanizado)
**Estado:** PROGRAMADA — implementada y verificada (suite QA 110/110 en PostgreSQL)

## Objetivo
Activar los cálculos oficiales del balance de equipos (Modelo 1 C-39-01 y
Modelo 2 C-39-02) según la Metodología del Balance de la Dirección de Equipos
(MICONS) y el congelado del balance certificado.

## Alcance técnico
- Nuevo submódulo `records/balance-calculations` con:
  - `balanceModel1Totals(year, entidad?)`: fila de totales C8-C23 recalculada,
    parque activo C10 = C8 - C9 (RF-BAL-02), valor de inventario (RF-BAL-03),
    S/B/R/A C13-C16 (RF-BAL-08), parque necesario/a reparar C17-C18 (RF-BAL-09)
    y rangos de edades motor/equipo C19-C22 (RF-BAL-10).
  - `balanceModel2Projection(year, entidad?, plan?)`: proyección del año plan
    con las fórmulas del Modelo 2 — MB = VP/EEMB (RF-BAL-04, fila 9), indicadores
    proyectados EEHP/EEMB/UP/CT con incremento (RF-BAL-05), horas por causales
    (RF-BAL-06), disponibilidad técnica = 100 - (%MTP+%RG+%ROT) (RF-BAL-07,
    fila 24), diferencia y relación plan vs base (RF-BAL-11) y vínculo con
    balance-mechanization: fila 32 VM y fila 33 grado de mecanización.
  - `balanceCrossValidations(year, entidad?)` y `saveBalanceValidations`:
    validaciones cruzadas V1-V4 de la metodología (MB e inventario base/plan
    entre Modelos 1 y 2) con persistencia en balance-validation.
  - `freezeBalance` / `unfreezeBalance` / `balanceFreezeState` (RF-BAL-14):
    congelado por año/entidad; guard en create/update/remove de balance-model1,
    balance-model2, balance-c39 y balance-mechanization.
- RF-BAL-12: `valorMecanizado` opcional por actividad en balance-mechanization
  (suma en `valorMecanizadoTotal`) para el valor de los trabajos mecanizados.
- Corregidos los WHERE JSON crudos (`data->>'year'`) de balance-model2
  (`fhePlanCausales`) y del nuevo módulo: filtrado en memoria portable
  PG/SQLite (alias sin citar no resuelve en PostgreSQL).

## Criterios de aceptación
1. Totales del Modelo 1 recalculados (QA-05-08) con parque activo y edades.
2. Proyección del Modelo 2 (QA-05-09): MB=EEMB/VP, disponibilidad técnica y GM.
3. V1-V4 con descuadre detectado y persistencia (QA-05-10).
4. Congelado bloquea create/update y unfreeze habilita (QA-05-11).
5. Suite QA completa 110/110 en verde sobre PostgreSQL.

## Convenciones
- Commits (Conventional Commits, español): `feat: descripción corta en presente`.
- Cambios exclusivamente en esta rama; integración vía Pull Request hacia `main`.
- Prohibido push directo a `main`; la rama se elimina tras el merge.
