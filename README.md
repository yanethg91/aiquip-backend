# aiQuip backend

Backend del sistema **aiQuip** de gestión de equipos (inventario, explotación, mantenimiento y reparaciones, balance) conforme al **Procedimiento SICONS** y a la *Especificación de Requisitos Funcionales v3* (ISO/IEC/IEEE 29148).

**Stack:** NestJS 10 · GraphQL (Apollo) · TypeORM · **PostgreSQL 16** (SQLite opcional solo para desarrollo rápido) · JWT.

## Documentación

- **[Manual de Usuario del sistema aiQuip](docs/Manual_Usuario_aiQuip.pdf)** — guía completa de uso por módulos (inventario, explotación, mantenimiento y reparaciones, balance y reportes), con el flujo de vida del equipo, pasos por pantalla y solución de problemas frecuentes. Versión editable en Word: [docs/Manual_Usuario_aiQuip.docx](docs/Manual_Usuario_aiQuip.docx).
- **[Pautas de Arquitectura del sistema aiQuip](docs/Pautas_Arquitectura_aiQuip.pdf)** — pautas a nivel de programación para nuevos sistemas con la misma tecnología y estructura: niveles de carpetas por módulo (module/resolver/service/dto/entity), estructura general de implementación y convenciones del stack NestJS 10 + GraphQL + TypeORM. Versión editable en Word: [docs/Pautas_Arquitectura_aiQuip.docx](docs/Pautas_Arquitectura_aiQuip.docx).
- **[Revisión requisito por requisito de la Especificación v3](docs/Revision_Requisitos_v3_aiQuip.pdf)** — matriz de trazabilidad de los 120 requisitos contra la implementación (93% backend implementado, 5 faltantes y plan de cierre). Versión editable: [docs/Revision_Requisitos_v3_aiQuip.docx](docs/Revision_Requisitos_v3_aiQuip.docx) · Matriz filtrable en Excel: [docs/Matriz_Trazabilidad_Requisitos_aiQuip_v3.xlsx](docs/Matriz_Trazabilidad_Requisitos_aiQuip_v3.xlsx).


## Arquitectura

```
src/
├── main.ts                     # Bootstrap en el puerto 8888, /graphql
├── app.module.ts               # Ensambla los ~106 módulos GraphQL
├── config/database.config.ts   # PostgreSQL 16 (por defecto) o SQLite con DB_TYPE=sqlite
├── common/
│   ├── dto/paginate.dto.ts     # PaginateDTO { skip, take, searchFields, sortField, select… }
│   └── types/paginated-crud.service.ts  # Motor de paginación/filtrado { count, items }
├── auth/                       # Login JWT, usuarios y roles (RF-INF-16)
└── modules/
    ├── nomenclators/           # Países, provincias, municipios, personas y cargos,
    │                           # entidades (REEUP/NIT), clasificador MICONS, marcas,
    │                           # modelos, operaciones, combustibles/aceites/grasas,
    │                           # normas de rendimiento, conceptos 126-254…
    ├── legal-person/           # Jerarquía UEB → empresa → OSDE → organismo
    ├── structure/              # Estructura organizativa
    ├── equipment/              # Equipos + motores + baterías + ruedas (RF-INV-01…03)
    ├── depreciation/           # Depreciación con tasas Resolución 701/2015 (RF-INV-08/09)
    ├── downgrades/             # Bajas técnicas y por traslado con aprobar/denegar
    │                           # por niveles empresa/grupo/MICONS (RF-INV-14…16)
    ├── workflow/               # Estados y transiciones de los flujos de baja (RF-NOM-11)
    ├── hourly-cost/            # Tarifa horaria PRECONS II: 16 nomencladores de reglas,
    │                           # perfil por equipo y calculateHourlyRate con las 21
    │                           # partidas y los 15 conceptos oficiales (RF-EXP-17)
    ├── consumption/            # Índices de consumo de combustible, grasa y aceite
    ├── records/                # Formularios SICON: MTP-1…13, NT-1…4, T-4, C-32A,
    │                           # C-33, C-34, C-35, C-37, C-38-1/2, 126-204/241/254,
    │                           # Modelo 1 y 2 del Balance, C-39, validaciones, serie
    │                           # histórica, expediente y paralización semanal
    ├── reports/                # Reportes de inventario (RF-INF-01/02), favoritos de
    │                           # reportes filtrados (RF-INF-08) y generateReport
    │                           # → PDF (pdfkit) y Excel (exceljs) en base64 (RF-INF-09/10)
    ├── storage/                # uploadFile / getMinioFile (bucket 'aiquip')
    └── infra/                  # Usuarios/roles, notificaciones, auditoría,
                                # expediente digital y configuración de reportes
```

## Contrato GraphQL

El esquema implementa **exactamente** las operaciones que consume el frontend Angular (`aiquip-frontend`): 476 campos raíz (queries y mutaciones) con el patrón de paginación transversal:

```graphql
query getEquipment($page: PaginateDTO!) {
  getEquipment(paginationDto: $page) { count items { … } }
}
```

con filtros `searchFields`/`orSearchFields` (operadores `CONTAINS`, `=`, `>`, `in`, `IS`…), orden por rutas anidadas (`classifier.brand.name`) y paginación `skip/take`.

## Puesta en marcha

```bash
# 1. Instalar dependencias
npm install --legacy-peer-deps

# 2. Configurar (PostgreSQL 16 por defecto; DB_TYPE=sqlite solo para desarrollo rápido)
cp .env.example .env

# 3. Construir y sembrar datos maestros (países, entidades SICON, equipos demo,
#    flujos de baja, índices de consumo, escalas salariales y usuario admin)
npm run build
npm run seed

# 4. Arrancar
npm start          # http://localhost:8888/graphql (Playground incluido)
```

### PostgreSQL (base de datos del sistema)

PostgreSQL 16 es la base de datos objetivo. Variables: `DB_TYPE=postgres` (por defecto),
`DB_HOST`, `DB_PORT`, `DB_USERNAME`, `DB_PASSWORD`, `DB_NAME`.

```bash
# con Docker Compose (levanta PostgreSQL 16 + backend ya configurados):
docker compose up

# o apuntando a un PostgreSQL existente:
DB_HOST=localhost DB_PORT=5432 DB_USERNAME=aiquip DB_PASSWORD=aiquip DB_NAME=aiquip npm start
```

### SQLite (solo desarrollo rápido, opcional)

```bash
DB_TYPE=sqlite npm run seed && DB_TYPE=sqlite npm start
```

### Usuario inicial

`admin / admin123` (configurable con `ADMIN_USER`/`ADMIN_PASSWORD` en `.env`).
`AUTH_REQUIRED=true` exige token JWT en todas las operaciones.

## Fórmulas implementadas

| Concepto | Fuente |
|---|---|
| Depreciación anual lineal por tasas máximas (20 % terrestres / 6 % maquinarias) | Resolución 701/2015, RF-INV-09 |
| Valor contable = valor inicial + avalúos + RG capitalizadas − depreciación acumulada | RF-INV-08 |
| Fondo horario bruto = equipos × días hábiles × 8 h | RF-EXP-19/22 |
| Tarifa horaria: 15 conceptos (depreciación/h, impuestos, seguros, electricidad, aceites, grasas, neumáticos, RyM 0,9×Dep/h 75/25, salarios, carga social, capital, 6 % gastos de operación, 4 % utilidad) + variantes sin operador | RF-EXP-17, modelo oficial |
| Flujo de bajas: Solicitada → Aprobada/Denegada Empresa → Grupo → MICONS | Manual de bajas, RF-INV-14…16 |

## Scripts

| Comando | Descripción |
|---|---|
| `npm run build` | Compilar (tsc → `dist/`) |
| `npm start` | Producción (`node dist/main`) |
| `npm run start:dev` | Modo watch |
| `npm run seed` | Sembrar datos maestros |
| `node scripts/verify-real-queries.js` | Ejecutar las queries reales del frontend contra el backend |
| `node scripts/generate-crud.js` | Regenerar los módulos CRUD estándar (`scripts/spec-*.js`) |
