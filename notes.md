# Nexus AI Notes

- [Setup](#setup)
- [Auth service: Prisma](#auth-service-prisma)
- [Nexus service: Drizzle](#nexus-service-drizzle)
- [Microservice data rules](#microservice-data-rules)
- [Concepts](#concepts)
- [System design patterns](#system-design-patterns)

## Setup

### Shared packages

Install in each service:

```bash
npm install -D \
  ../../../shared-packages/eslint-config \
  ../../../shared-packages/prettier-config \
  ../../../shared-packages/typescript-config
```

### PostgreSQL in Docker

```bash
# Start it
docker compose up -d postgres

# Open a psql shell
docker compose exec postgres psql -U nexus -d postgres
```

### Type checking

```bash
npm run typecheck   # runs: tsc --noEmit
```

Checks for TypeScript errors without running the app or generating build files.

## Auth service: Prisma

Run everything from `backend/express/auth-service`.

### After changing `src/prisma/contract.prisma`

1. Regenerate the contract and update the database:

   ```bash
   npx prisma contract emit          # or: npm run contract:emit
   npx prisma db update --dry-run    # preview the changes
   npx prisma db update              # apply them to the local database
   npx prisma db sign                # only once the database matches the contract
   ```

2. Check the code:

   ```bash
   npm run typecheck
   npm run build
   ```

3. Commit and push:

   ```bash
   git add src/prisma/contract.prisma \
     src/prisma/contract.json \
     src/prisma/contract.d.ts \
     migrations

   git commit -m "update database contract"
   git push origin main
   ```

- `contract emit` regenerates `contract.json` and `contract.d.ts`.
- `db sign` is **not** a migration command.

### Google login packages

```bash
npm install passport passport-google-oidc
npm install -D @types/passport-google-oidc @types/passport-openidconnect
```

## Nexus service: Drizzle

Run everything from `backend/express/nexus-service`. Version: `1.0.0-rc.6` (release candidate, pinned).

### After changing a `model.ts`

```bash
npm run db:generate -- --name add_status   # create the SQL migration
# read the generated SQL in drizzle/
npm run db:migrate                         # apply it
```

`npm run db:studio` opens a database browser. Commit the `drizzle/` folder.

| File | Purpose |
| --- | --- |
| `drizzle.config.ts` | Where the tables and database are |
| `src/db/index.ts` | Database connection |
| `src/modules/**/model.ts` | Table definitions |
| `src/modules/**/repository.ts` | Queries |

### v1 differences from older tutorials

- Import from `drizzle-orm/postgres`; `pg` is not needed.
- Use `defineRelations`, not `relations()`.
- Import Zod helpers from `drizzle-orm/zod`.
- Each migration has its own folder.

## Microservice data rules

- Each service owns its database: `auth_db` for auth, `nexus_db` for nexus.
- Use foreign keys **inside** a service, never **across** services.
- For another service's data, store only the ID. Example: `documents.owner_id` holds the auth user ID (an integer).
- Take the owner ID from the verified token, not the request body.
- There is no cascade across databases, so clean up through an API call or an event.
- There is no `JOIN` across databases, so fetch by ID through the other service's API.

## Concepts

_30/11/2026_

| Concept | What I learned |
| --- | --- |
| Fail-fast principle | Detect invalid configuration before accepting traffic |
| Single Responsibility Principle | Separate application and lifecycle management |
| Configuration management | Centralized, validated, type-safe configuration |
| Liveness probe | Determine whether a process is alive |
| Readiness probe | Determine whether a service can receive traffic |
| Independent runtime | Each microservice manages its own process |
| Reproducible builds | Separate development and compiled execution |

### Custom error names

JavaScript's built-in `Error` class already has a `name` property:

```text
Error
 ├── name
 ├── message
 └── stack
```

Set `this.name = "AppError"` in the custom class constructor:

```ts
const err = new AppError("User not found", 404);

console.log(err.name);    // AppError
console.log(err.message); // User not found
```

## System design patterns

| Requirement | Pattern |
| --- | --- |
| Find nearby restaurants | Geohash |
| Handle popular restaurants | Hot Key Mitigation |
| Avoid unnecessary database lookups | Bloom Filter |
| Scale menu searches independently | CQRS |
| Maintain order history | Event Sourcing |
| Coordinate payment and order creation | Saga |
| Publish order events reliably | Outbox Pattern |
| Synchronize search index | CDC (Change Data Capture) |
| Prevent concurrent resource allocation | Distributed Lock or Atomic Update |
| Reject stale workers | Fencing Token |
| Recover from database crashes | WAL (Write-Ahead Logging) |
| Replicate consistent state | Raft |
| Elect a scheduler coordinator | Leader Election |
| Configure replica consistency | Quorum |
| Handle excessive order traffic | Backpressure |
| Recover from temporary service failures | Retry with Backoff |
