# Definición de iteración — chore/qa-suite-cicd

**Tipo:** chore · **Ámbito:** backend+frontend · **Base de integración:** `main`
**Requisitos cubiertos:** Infraestructura de calidad (no RF)
**Estado:** DEFINIDA — pendiente de programar (esta rama parte sin cambios funcionales)

## Objetivo
Incorporar la suite QA (113 pruebas: 106 API + 7 UI) al repositorio y ejecutarla en CI con GitHub Actions.

## Alcance técnico
- Carpeta `qa/` con la suite (API GraphQL + Playwright UI) parametrizada por entorno.
- Workflow `.github/workflows/qa.yml`: backend en :8888 con seed, frontend en :9911,
  ejecución de la suite en cada PR hacia `main`.
- Publicación del resumen (markdown) como artefacto del workflow.

## Criterios de aceptación
1. `qa/` versionado con instrucciones de ejecución local.
2. Workflow en verde en un PR de prueba.
3. El merge a `main` queda bloqueado si la suite falla (protección de rama sugerida).

## Convenciones
- Commits (Conventional Commits, español): `chore: descripción corta en presente`.
- Cambios exclusivamente en esta rama; integración vía Pull Request hacia `main`.
- Prohibido push directo a `main`; la rama se elimina tras el merge.
- Toda prueba de la suite QA (113 ítems) debe permanecer en verde antes del merge.

## Referencia
Fuente local de la suite: `/home/z/my-project/scripts/aiquip_e2e/` (no versionada aún)
