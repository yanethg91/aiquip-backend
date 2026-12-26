# Definición de iteración — docs/pautas-arquitectura-repo

**Tipo:** docs · **Ámbito:** backend · **Base de integración:** `main`
**Requisitos cubiertos:** Documentación transversal (no RF)
**Estado:** DEFINIDA — pendiente de programar (esta rama parte sin cambios funcionales)

## Objetivo
Incorporar al repositorio las Pautas de Arquitectura del sistema (Word + PDF) y enlazarlas desde el README.

## Alcance técnico
- Subir `docs/Pautas_Arquitectura_aiQuip.docx` y `.pdf` al backend.
- Sección «Documentación» del README con enlaces a Manual de Usuario y Pautas.
- Misma acción espejo en el repositorio frontend (rama equivalente).

## Criterios de aceptación
1. Archivos presentes en `docs/` y enlazados desde el README (render correcto en GitHub).
2. La carpeta `docs/` no contiene artefactos temporales.

## Convenciones
- Commits (Conventional Commits, español): `docs: descripción corta en presente`.
- Cambios exclusivamente en esta rama; integración vía Pull Request hacia `main`.
- Prohibido push directo a `main`; la rama se elimina tras el merge.
- Toda prueba de la suite QA (113 ítems) debe permanecer en verde antes del merge.

## Referencia
Fuente local: `/home/z/my-project/download/Pautas_Arquitectura_aiQuip.docx|pdf` (no subidos aún)
