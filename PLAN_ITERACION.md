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

## Convenciones
- Commits (Conventional Commits, español): `feat: descripción corta en presente`.
- Cambios exclusivamente en esta rama; integración vía Pull Request hacia `main`.
- Prohibido push directo a `main`; la rama se elimina tras el merge.
- Toda prueba de la suite QA (113 ítems) debe permanecer en verde antes del merge.

## Referencia
Módulo legado con GPS: `feature/insumos-entity` (`src/ai-quip/inv/`)
