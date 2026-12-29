# Suite QA / E2E de aiQuip

Suite completa de pruebas: **113 ítems** (106 API GraphQL + 7 UI Playwright)
que cubren los casos de uso del ciclo de vida SICONS (CU-01 a CU-08).

## Contenido

| Archivo | Descripción |
|---|---|
| `qa_lib.py` | Cliente GraphQL + runner de pruebas funcionales (parametrizado por entorno). |
| `qa_flow1.py` | Fases 0-2: autenticación, nomencladores e inventario (CU-01 a CU-03). |
| `qa_flow2.py` | Fases 3-4: explotación y mantenimiento (CU-04 a CU-05). |
| `qa_flow3.py` | Fases 5-9: balance, bajas, reportes/infraestructura, negativos y limpieza. |
| `run_all.py` | Orquestador: ejecuta las 106 pruebas API y emite los reportes JSON/Markdown. |
| `e2e_ui.py` | 7 pruebas de UI con navegador real (Playwright) contra el frontend. |
| `e2e_ui_6screens.py` | 8 pruebas de UI de las 6 pantallas de las iteraciones (GPS, km, SIE-C, mecanización, MTP-10 RG, C-32A causales + diálogo FHE). |
| `consolidar_informe.py` | Consolida los reportes de la última ejecución. |
| `spa_server.py` | Servidor estático auxiliar para servir el build del frontend en CI. |

## Ejecución local (API)

```bash
# 1. Backend levantado y con seed (por defecto http://localhost:8888/graphql)
npm run build && npm run seed
node dist/main &

# 2. Suite API (106 pruebas)
cd qa && python3 run_all.py
```

Variables de entorno opcionales:

| Variable | Por defecto | Descripción |
|---|---|---|
| `QA_BACKEND_URL` | `http://localhost:8888/graphql` | Endpoint GraphQL del backend. |
| `QA_FRONTEND_URL` | `http://localhost:9911` | Base del frontend (para pruebas UI). |

## Ejecución local (UI)

```bash
pip install playwright && playwright install chromium
cd qa && python3 e2e_ui.py
# 6 pantallas de las iteraciones (requiere frontend servido)
cd qa && python3 e2e_ui_6screens.py
```

## Integración continua

El workflow `.github/workflows/qa.yml` ejecuta la suite completa en cada PR
hacia `main`: levanta el backend (:8888) con seed, construye y sirve el
frontend (:9911), y corre las 113 pruebas. **El merge a `main` debe quedar
bloqueado si la suite falla** (protección de rama sugerida en Settings →
Branches → Require status checks: `qa-suite`).

## Convención de calidad

- Toda prueba de la suite (113 ítems) debe permanecer en verde antes del merge.
- Los reportes de la última ejecución se publican como artefacto del workflow.
