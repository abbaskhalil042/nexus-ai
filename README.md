# core-api

```
npm install express dotenv cors helmet
npm install -D typescript tsx @types/node @types/express @types/cors

npx tsc --init

```

Phase 0 — Foundation
[ ] Verify existing service structure
[ ] Root Docker Compose
[ ] Database ownership and migrations
[ ] Environment validation
[ ] Shared error and logging contracts
[ ] Health and readiness endpoints

Phase 1 — Authentication
[ ] User and identity models
[ ] Email/password registration
[ ] Email verification
[ ] Google OAuth
[ ] Access and refresh tokens
[ ] Rotation and reuse detection
[ ] Session management
[ ] Frontend interceptors and cross-tab coordination

Phase 2 — Multi-tenancy
[ ] Workspace provisioning
[ ] Membership and RBAC
[ ] Tenant authorization middleware
[ ] Workspace switching
[ ] Knowledge base CRUD
[ ] Tenant isolation tests

Phase 3 — Document management
[ ] Object storage adapter
[ ] Presigned upload URLs
[ ] Document lifecycle
[ ] Quota enforcement
[ ] Upload completion verification

Phase 4 — Ingestion engineering
[ ] RabbitMQ topology
[ ] Transactional outbox
[ ] Python consumers
[ ] Document extraction and chunking
[ ] Embedding and vector indexing
[ ] Retries and dead-letter queues

Phase 5 — RAG and conversations
[ ] Conversation and message models
[ ] Authorized retrieval
[ ] Reranking and context assembly
[ ] LLM streaming
[ ] Citations
[ ] Usage accounting
[ ] RAG evaluations

Phase 6 — Commercial features
[ ] Invitations
[ ] Plans and subscriptions
[ ] Payment webhooks
[ ] Analytics
[ ] Notifications and audit logs

Phase 7 — Production readiness
[ ] Integration and load testing
[ ] Security review
[ ] Distributed tracing
[ ] CI/CD
[ ] Deployment and backups
[ ] Operational runbooks
