# Definición de iteración — feat/mnt-13-acumulado-rg-semestral

**Tipo:** feat · **Ámbito:** backend · **Base de integración:** `main`
**Requisitos cubiertos:** RF-MNT-13 (P1) · refuerza RF-MNT-06, RF-MNT-10, RF-MNT-12
**Estado:** DEFINIDA — pendiente de programar (esta rama parte sin cambios funcionales)

## Objetivo
Acumulado de reparaciones generales (RG) por semestre y contadores que reinician tras MTL.

## Alcance técnico
- Backend: servicio de acumulados en `records/mtp9` (informe de averías/RG) con
  agregación semestral por equipo: `rgAcumuladoSemestre`, `fechaUltimaRG`.
- `mtp10` (avisos): incluir RG previas, acumulado y control de 30 días de antelación (RF-MNT-12).
- `mtp12`/`mtp13`: al ejecutar MTL sellado, reinicio del acumulado (RF-MNT-10) y
  objetivo semestral en el plan MTP-6 (RF-MNT-06).

## Criterios de aceptación
1. Query `rgAcumuladoSemestre(equipo, año, semestre)` con cuadratura contra MTP-9.
2. Aviso MTP-10 muestra RG previas + acumulado + validación de 30 días.
3. Tras MTL sellado, el acumulado reinicia (prueba API demuestra el reinicio).
4. ≥4 pruebas API nuevas en verde.

## Convenciones
- Commits (Conventional Commits, español): `feat: descripción corta en presente`.
- Cambios exclusivamente en esta rama; integración vía Pull Request hacia `main`.
- Prohibido push directo a `main`; la rama se elimina tras el merge.
- Toda prueba de la suite QA (113 ítems) debe permanecer en verde antes del merge.
