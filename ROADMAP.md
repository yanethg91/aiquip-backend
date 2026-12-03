# Roadmap para entender aiquip-backend

Guía para un desarrollador nuevo que ingresa al proyecto. Ordenada de "qué es esto" a "cómo escribo código yo mismo", con el porqué de cada paso y referencias a archivos reales.

---

## Mapa mental rápido del proyecto

```
ai-quip-backend  →  API GraphQL (NestJS + TypeORM + PostgreSQL)
├── src/main.ts          ← punto de arranque
├── src/app.module.ts    ← cablea todo (~40 módulos de dominio)
├── entites.ts           ← registro central de entidades
├── schema.gql           ← autogenerado (NO tocar a mano)
└── src/
    ├── config/          ← infraestructura: DB, GraphQL, auth, seeds
    ├── common/          ← constantes, enums, tipos compartidos
    ├── ai-quip/         ← EL NEGOCIO: cada feature es una carpeta
    │   ├── brand/       (ejemplo mínimo)
    │   ├── equipment/   (núcleo del dominio)
    │   ├── legal-person/
    │   └── ...
    └── ...
```

**Stack:** NestJS · GraphQL code-first (Apollo) · TypeORM 0.3 · PostgreSQL · class-validator · Automapper · Winston. Auth delegado a un microservicio externo (AISecurity). Pruebas con Jest.

---

## Stack en detalle

| Capa | Tecnología | Dónde se configura |
|------|------------|--------------------|
| Web framework | NestJS (Express) | `src/main.ts`, `src/app.module.ts` |
| GraphQL | `@nestjs/graphql` + Apollo (code-first) | `src/config/graphql/apollo.ts` |
| ORM | TypeORM 0.3.17 | `src/config/type-orm/typeOrm.config.ts` |
| Base de datos | PostgreSQL | `.env` (`TYPEORM_*`) |
| Validación | class-validator + class-transformer | `ValidationPipe` global en `main.ts` |
| Mapeo DTO ↔ Entity | Automapper (`@automapper/*`) | `AutomapperModule.forRoot` en `app.module.ts` |
| Logging | Winston + rotación diaria | `src/main.ts` |
| Auth | Microservicio externo AISecurity | `src/config/security/guards/permissions.guard.ts` |
| Jobs programados | `@nestjs/schedule` | `src/ai-quip/depreciation/depreciation.service.ts` |
| Tests | Jest + ts-jest | config inline en `package.json` |
| Librería interna | `@ai-package/nest-common` | `.npmrc` (registro privado) |

---

## Roadmap en 8 etapas

### Etapa 0 — Tirelo arriba (antes de leer nada)

1. Revisa `.npmrc` (apunta al registro de `@ai-package/nest-common`). Si el registro es interno, asegúrate de tener VPN/acceso.
2. `npm install` (o `yarn install` — hay `yarn.lock`).
3. Configura `.env` con Postgres local (`TYPEORM_HOST`, `TYPEORM_PORT`, etc.).
4. `npm run start:dev` → `nest start --watch`. Levanta en `APP_PORT || 8881`.
5. Abre `http://localhost:8881/graphql` → GraphQL Playground.

**¿Por qué primero correrlo?** Necesitas palpar el modelo mental ("resolvers = queries/mutations") antes de leerlo como código. También confirma que tienes acceso al package privado y al Postgres.

---

### Etapa 1 — Entiende el "hola mundo" del framework NestJS

NestJS tiene una convención muy fuerte: **Module → Controller/Resolver → Service → Provider** con **Dependency Injection**. Si no la conoces, dedica ~30 min a:

- Conceptos: `@Module()`, `@Injectable()`, providers/imports/exports, jerarquía de módulos global vs. feature.
- El patrón "feature module": todo lo de un dominio agrupado y autónomo.

**¿Por qué importa aquí?** Este repo NO improvisa: cada feature bajo `src/ai-quip/<name>/` es un Nest module clásico. Cuando entiendas el patrón, vas a entender el 80% del repo mirando un solo módulo.

---

### Etapa 2 — Recorre el cableado de arranque, en orden

Sigue el flujo real de un request desde que entra hasta que toca DB:

| # | Archivo | Qué aprender |
|---|---------|--------------|
| 1 | `src/main.ts` | Cómo se crea el `NestExpressApplication`, el logger Winston con rotación diaria, `useContainer` (DI de class-validator) y `ValidationPipe` global. |
| 2 | `src/app.module.ts` | Todo es "imports". Identifica: `ConfigModule` (global), `TypeOrmModule.forRootAsync` con factory, `GraphQLModule.forRoot` (Apollo, code-first), `AutomapperModule`, `ScheduleModule`, y la lista de ~40 módulos de `ai-quip/`. **Un solo guard global:** `PermissionsGuard`. |
| 3 | `entites.ts` | El `ENTITIES: Entity[]` array — **aquí registras cualquier entidad nueva**, sino TypeORM no la ve. |
| 4 | `src/config/type-orm/typeOrm.config.ts` + `datasource.config.ts` | Cómo se construye el pool. Ojo: `synchronize:false`, `migrationsRun:false` → el esquema **no** se toca solo; se maneja con migraciones manuales (`npm run typeorm:run`). |
| 5 | `src/config/graphql/apollo.ts` | `autoSchemaFile:'schema.gql'`, `dateScalarMode:'isoDate'`, subscriptions habilitadas, introspección on. |
| 6 | `src/config/security/guards/permissions.guard.ts` | El corazón del auth. Si `WITH_SECURITY !== 'true'`, todo pasa (`noSec`). Si no, llama a AISecurity con el token del header y checa `verifyToken(permissions)`. |

**Checkpoint:** debes poder responder: *"¿Dónde declaro que el server escuche en otro puerto? ¿Por qué si cambio una columna de un entity no se ve reflejada en la DB al reiniciar?"*
Respuestas: `.env` con `APP_PORT`; porque `synchronize:false`.

---

### Etapa 3 — Sedimento en UN módulo chico y completo

Trabaja este orden de lectura sobre **`src/ai-quip/brand/`** (es el CRUD más simple y contiene todo el patrón):

1. `brand/brand.module.ts` — declara `DataSourceConnection`, `TypeOrmModule.forFeature([Brand])`, providers (resolver, service, mapper).
2. `brand/entities/brand.entity.ts` — `@ObjectType()` + `@Entity()` + `@AutoMap()`. Extiende `CBaseEntity` (id, timestamps, version, is_mutable). **La entidad sirve a la vez para DB y GraphQL** (code-first puro).
3. `brand/dto/` — inputs/outputs (`input-create-brand`, `input-update-brand`, `paginate-dto`). Tipos **GQL** (`@InputType`/`@ObjectType`), no HTTP.
4. `brand/mapper/brand-profile.ts` — Automapper: cómo se mapea entity↔DTO.
5. `brand/brand.service.ts` — extiende `CrudServiceBase<Brand>` (de `@ai-package/nest-common`). Inyecta `DataSource`, usa `connection.transaction(mgr => mgr.getRepository(Brand)...)`. Métodos: `findAll` (con paginación), `findOne`, `create`, `update`, `remove`.
6. `brand/brand.resolver.ts` — `@Query` / `@Mutation`, `@Args(...)`, protegido con `@UseGuards(PermissionsGuard)` + `@PERMISSIONS('brand_list', 'brand_create', ...)`.
7. `brand/brand.service.spec.ts` / `brand.resolver.spec.ts` — Jest con `Test.createTestingModule`. Hoy son smoke tests ("should be defined").

**¿Por qué este orden?** Reproduce la trayectoria de los datos: *lo que persiste (entity) → lo que viaja (dto) → cómo se transforma (mapper) → la lógica (service) → el contrato GraphQL (resolver) → cómo se prueba (spec)*. Es el esqueleto que replicarás siempre.

---

### Etapa 4 — Los conceptos transversales que dan miedo

- **GraphQL code-first**: NO se edita `schema.gql`. Se genera desde decoradores al arrancar. Para ver cambios en el schema, basta guardar el archivo con `nest start --watch`.
- **Permisos**: catálogo en `src/config/security/data/permission.data.ts` (clave → nombre en español). Cuando añadas un resolver, **agrega ahí** la nueva clave y úsala con `@PERMISSIONS(...)`. Si no, el guard la rechaza (a menos que `WITH_SECURITY !== 'true'`).
- **Reglas/columnas**: las restricciones (unique, length, nullable) están externalizadas en `src/config/rules/<name>.rules.ts`. Las entidades referencian esos rules, no valores hardcodeados.
- **Transacciones**: siempre vía `connection.transaction(async mgr => mgr.getRepository(X)...)`. Nunca uses `repository.save` fuera de una transacción si el cambio cruza entidades.
- **Soft delete**: `CBaseEntity` ya trae `deleted_at`. Respeta el patrón de eliminación lógica de `CrudServiceBase`.

---

### Etapa 5 — Crea tu primer feature, clonando el patrón

Meta: añadir un CRUD `sample` (o lo que el dominio necesite).

Pasos:

1. Copia `brand/` → `sample/` y renombra todo (`Brand` → `Sample`, `brand_` → `sample_`).
2. Crea/edita `src/config/rules/sample.rules.ts` con las columnas.
3. Registra la entidad en `entites.ts`.
4. Declara el módulo en `src/app.module.ts` dentro de `imports`.
5. Añade las claves de permiso en `src/config/security/data/permission.data.ts` y úsalas en `@PERMISSIONS(...)`.
6. Crea la migración: `npm run typeorm:migrate --name=AddSample` → revisa el archivo en `src/migrations/` → `npm run typeorm:run`.
7. Valida en `http://localhost:8881/graphql` con Playground, probando query/mutation (incluye el header auth si `WITH_SECURITY=true`).
8. Escribe un `*.spec.ts` (aunque sea de smoke). `npm test`.

**¿Por qué clonar y no inventar?** Este repo está construido por convenciones. Desviarse rompe el guard, el registro, la generación del schema y la paginación del `CrudServiceBase`. Imitar es la forma rápida y segura.

---

### Etapa 6 — Conecta puntos al negocio, no más a la infraestructura

Cuando ya domines el patrón, sube el foco al dominio. Lee en este orden:

1. `src/ai-quip/legal-person/` + `structure` + `person-position` → la jerarquía organizacional (padre/hijos, "Nación" como raíz). Tiene `@RootOfTree`, queries recursivas. Forward-ref con `email`.
2. `src/ai-quip/equipment/` → el corazón del dominio. Tira tiempo aquí: depende de `equipment-battery`, `equipment-engine`, `equipment-wheel`, `legal-person`, `structure`. Es el service más pesado.
3. `src/ai-quip/equipment-standard/` + `equipment-exploitation/` (`registry-c32`, `roadmap`).
4. `src/ai-quip/workflow-status/` + `workflow-status-transition/` → la máquina de estados.
5. `requests-for-transfers-downgrades/` + `requests-for-technical-downgrades/` → workflow con operaciones `approve`/`deny`.
6. `src/ai-quip/depreciation/` → el único `@Cron` activo (mensual, día 1). Buen ejemplo de job programado.

He aquí donde el dominio "habla": relaciones entre módulos, forward-refs, y transacciones multi-entidad.

---

### Etapa 7 — Pruebas, migraciones y heritage

- **Tests**: co-localizados (`*.spec.ts`). Hoy son mínimos; sube el listón poco a poco. E2E (script `test:e2e`) referencia `./test/jest-e2e.json` pero **no existe** el directorio `test/` en el repo — si lo necesitas, créalo.
- **Migraciones**: nunca edites el schema a mano ni prendas `synchronize`. Flujo: `npm run typeorm:migrate --name=...` (genera), revisa up/down, `npm run typeorm:run`. Para revertir, `npm run typeorm:revert`.
- **Seeds**: `src/config/seeds/` con `seed.ts` y JSON (`countries.json`, etc.). Útil para poblar catálogos.
- **Logs**: Winston con rotación diaria en `logs/`. Útil para debug en prod.
- **Estilo**: commitlint + husky exigen conventional commits (`feat:`, `fix:`, `chore:`...). ESLint + Prettier ya configurados.

---

## Reglas de oro

- **`schema.gql` SE GENERA, NO se edita.**
- **Cada nueva entidad → agregarla a `entites.ts`.**
- **Cada nuevo resolver → declarar su permiso en `permission.data.ts`.**
- **`synchronize:false`** → el esquema NO cambia solo; usa migraciones.
- **El servicio extiende `CrudServiceBase`** y usa `connection.transaction(...)`; no inyectes repos sueltos sin transacción cuando haya escrituras multi-entidad.
- **`WITH_SECURITY`** controla todo: en dev (`!= 'true'`) el guard pasa sin token; en prod debe estar `'true'`.
- **Conventional commits** o husky te rechaza el commit.

---

## Scripts útiles (de `package.json`)

| Script | Para qué |
|--------|----------|
| `npm run start:dev` | Levantar en modo watch (desarrollo) |
| `npm run start:prod` | Compilar y ejecutar el `dist/` |
| `npm run build` | Compilar sin ejecutar |
| `npm test` | Correr unit tests (Jest) |
| `npm run test:e2e` | E2E (ojo: falta `test/` en el repo) |
| `npm run typeorm:migrate --name=Foo` | Generar una migración |
| `npm run typeorm:run` | Aplicar migraciones pendientes |
| `npm run typeorm:revert` | Revertir la última migración |
| `npm run lint` | ESLint |
| `npm run format` | Prettier |

---

## Referencia rápida de archivos clave

| Archivo | Qué contiene |
|---------|--------------|
| `src/main.ts` | Bootstrap del server |
| `src/app.module.ts` | Root module, cableado global |
| `entites.ts` | Registro central de entidades TypeORM |
| `schema.gql` | Schema GraphQL autogenerado |
| `src/config/type-orm/typeOrm.config.ts` | Config de conexión TypeORM |
| `src/config/type-orm/datasource.config.ts` | Pool de DataSources |
| `src/config/graphql/apollo.ts` | Config Apollo (GraphQL) |
| `src/config/graphql/date.scalars.ts` | Scalar de fecha personalizado |
| `src/config/security/guards/permissions.guard.ts` | Guard global de permisos |
| `src/config/security/data/permission.data.ts` | Catálogo de claves de permiso |
| `src/config/security/decorators/permissions.decorator.ts` | Decorador `@PERMISSIONS` |
| `src/config/health-check/health-check.controller.ts` | Health checks (Terminus) |
| `src/config/seeds/seed.ts` | Seeds de catálogos |
| `src/config/seeds/migrations/` | Migraciones-seed |
| `src/ai-quip/` | ~40 módulos de dominio |
| `src/common/` | Constantes, enums, tipos compartidos |

---

## Próximos pasos sugeridos

- **Etapa 5 en vivo**: crear juntos un feature nuevo de punta a punta.
- **Deep dive en `equipment.service.ts`**: donde está la salsa del dominio.
- **Entender `legal-person`**: jerarquía organizacional y forward-refs.

Elige uno y seguimos.
