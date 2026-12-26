# Definición de iteración — feat/exp-12-km-recorridos

**Tipo:** feat · **Ámbito:** backend · **Base de integración:** `main`
**Requisitos cubiertos:** RF-EXP-12
**Estado:** DEFINIDA — pendiente de programar (esta rama parte sin cambios funcionales)

## Objetivo
Registrar km recorridos diarios y acumulados del mes por equipo, como fuente de MTP-6 y tarifas.

## Alcance técnico
- Backend: campos tipados `kmDia` y `kmAcumuladoMes` en el registro diario
  (`work-order-c32a` payload o nuevo submódulo `records/km-record` según acople).
- Validación: km del día ≥ 0; acumulado = suma mensual recalculable.
- Exposición en `production-c33` cuando la operación sea transporte (viajes × capacidad).

## Criterios de aceptación
1. Registro diario de km con acumulado mensual consistente (recalculable por query).
2. Integración con MTP-6 (bitácora) y con C-33 de transporte.
3. ≥2 pruebas API nuevas en verde (registro + acumulado).

## Convenciones
- Commits (Conventional Commits, español): `feat: descripción corta en presente`.
- Cambios exclusivamente en esta rama; integración vía Pull Request hacia `main`.
- Prohibido push directo a `main`; la rama se elimina tras el merge.
- Toda prueba de la suite QA (113 ítems) debe permanecer en verde antes del merge.
