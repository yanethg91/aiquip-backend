<<<<<<< HEAD
# Definición de iteración — feat/inv-07-gps-inventario

**Tipo:** feat · **Ámbito:** backend · **Base de integración:** `main`
**Requisitos cubiertos:** RF-INV-07 (P2)
**Estado:** DEFINIDA — pendiente de programar (esta rama parte sin cambios funcionales)

## Objetivo
Registrar el número de GPS del equipo y su vinculación dedicada, con consulta por coordenadas.

## Alcance técnico
- Backend: ampliar `inv-equipment` (módulo `src/modules/records/inv-equipment/`) con campo
  `gpsNumber` tipado (String, nullable) y entidad de vinculación `inv-gps-link` (equipo, GPS,
  fecha desde/hasta) siguiendo el patrón entity/input/service/resolver/module existente.
- Schema: `createInvEquipment` acepta `gpsNumber`; nueva query `invGpsLinksByEquipment`.
- Referencia de portado: el legado `feature/insumos-entity` ya modela GPS
  (`src/ai-quip/inv/…`, 3 apariciones en schema) — portar el modelo, no la estructura.

## Criterios de aceptación
1. CRUD de GPS/vinculación operativo por GraphQL con validación de unicidad por GPS activo.
2. El listado de inventario expone el número de GPS por equipo.
3. Suite QA ampliada con ≥2 pruebas API (crear vinculación + consultar) en verde.
=======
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
>>>>>>> origin/feat/exp-12-km-recorridos

## Convenciones
- Commits (Conventional Commits, español): `feat: descripción corta en presente`.
- Cambios exclusivamente en esta rama; integración vía Pull Request hacia `main`.
- Prohibido push directo a `main`; la rama se elimina tras el merge.
- Toda prueba de la suite QA (113 ítems) debe permanecer en verde antes del merge.
<<<<<<< HEAD

## Referencia
Módulo legado con GPS: `feature/insumos-entity` (`src/ai-quip/inv/`)
=======
>>>>>>> origin/feat/exp-12-km-recorridos
