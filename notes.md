{
"cells": [
{
"cell_type": "markdown",
"id": "3acbbaee",
"metadata": {},
"source": [
"# npm run typecheck (\"typecheck\": \"tsc --noEmit\")\n",
"```npm run typecheck is a command used to check TypeScript errors in your project without running the application or generating build files (depending on the configured script).```"
]
},
{
"cell_type": "markdown",
"id": "d4b54289",
"metadata": {},
"source": [
"30/11/2026\n",
"\n",
"Concept\tWhat you learned\n",
"Fail-fast principle\tDetect invalid configuration before accepting traffic\n",
"Single Responsibility Principle\tSeparate application and lifecycle management\n",
"Configuration management\tCentralized, validated, type-safe configuration\n",
"Liveness probe\tDetermine whether a process is alive\n",
"\n",
"Readiness probe\tDetermine whether a service can receive traffic\n",
"Independent runtime\tEach microservice manages its own process\n",
"Reproducible builds\tSeparate development and compiled execution"
]
},
{
"cell_type": "markdown",
"id": "c3e0ec95",
"metadata": {},
"source": [
"# name already exists in JavaScript's built-in Error class.\n",
"\n",
"Error\n",
" ├── name\n",
" ├── message\n",
" └── stack\n",
"\n",
" const err = new AppError(\"User not found\", 404);\n",
" this.name = \"AppError\";\n",
"\n",
" ```\n",
" const err = new AppError(\"User not found\", 404);\n",
"\n",
"console.log(err.name);\n",
"// AppError\n",
"\n",
"console.log(err.message);\n",
"// User not found ```"
]
},
{
"cell_type": "markdown",
"id": "47e2c9f1",
"metadata": {},
"source": [
"| Requirement | Pattern |\n",
"| --------------------------------------- | --------------------------------- |\n",
"| Find nearby restaurants | Geohash |\n",
"| Handle popular restaurants | Hot Key Mitigation |\n",
"| Avoid unnecessary database lookups | Bloom Filter |\n",
"| Scale menu searches independently | CQRS |\n",
"| Maintain order history | Event Sourcing |\n",
"| Coordinate payment and order creation | Saga |\n",
"| Publish order events reliably | Outbox Pattern |\n",
"| Synchronize search index | CDC (Change Data Capture) |\n",
"| Prevent concurrent resource allocation | Distributed Lock or Atomic Update |\n",
"| Reject stale workers | Fencing Token |\n",
"| Recover from database crashes | WAL (Write-Ahead Logging) |\n",
"| Replicate consistent state | Raft |\n",
"| Elect a scheduler coordinator | Leader Election |\n",
"| Configure replica consistency | Quorum |\n",
"| Handle excessive order traffic | Backpressure |\n",
"| Recover from temporary service failures | Retry with Backoff |"
]
}
],
"metadata": {
"language_info": {
"name": "python"
}
},
"nbformat": 4,
"nbformat_minor": 5
}

<!--  -->

```
<!-- needs to be installed in each service -->
npm install -D \
  ../../../shared-packages/eslint-config \
  ../../../shared-packages/prettier-config \
  ../../../shared-packages/typescript-config
```

Connect to PostgreSQL inside Docker:
docker compose exec postgres psql -U nexus -d postgres

<!-- when you change in the contract file-->

# When you change src/prisma/contract.prisma, run this from the auth service directory:

npm run contract:emit
npx prisma db update --dry-run
npx prisma db update

<!-- / -->

cd backend/express/auth-service

npx prisma contract emit
npx prisma db update --dry-run
npx prisma db update
npx prisma db sign

npm run typecheck
npm run build

Then commit and push:

git add src/prisma/contract.prisma \
 src/prisma/contract.json \
 src/prisma/contract.d.ts \
 migrations

git commit -m "update database contract"
git push origin main

Important:

- Always run commands inside backend/express/auth-service.
- contract emit regenerates contract.json and contract.d.ts.
- db update --dry-run previews changes.
- db update applies changes to your local database.
- Run db sign only after the database matches the contract.
- Do not use db sign as a migration command.

# <!-- google login  -->

npm install passport passport-google-oidc

npm install -D @types/passport-google-oidc @types/passport-openidconnect

      /**
     * npx prisma db sign
    From the auth-service directory, run:

docker compose up -d postgres
npx prisma db update --dry-run
npx prisma db update
npx prisma db sign
\*/
