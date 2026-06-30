---
name: repository-boundary
description: Keep database and ORM access inside repository implementations
metadata:
  type: Reference
  origin: harness-engineering/ch6
  helpful: 0
  harmful: 0
  status: active
---

# Repository Boundary

## Rules

1. Only repositories import ORM clients or raw database drivers.
2. Services depend on repository interfaces, not concrete persistence details.
3. Do not expose ORM args, payloads, or transaction objects to services.
4. Make transaction boundaries explicit in method names or service flow.

## Checklist

- [ ] `@prisma/client`, `PrismaClient`, and `prisma.` appear only in repositories or DB setup
- [ ] Service tests can use an in-memory or fake repository
- [ ] Repository returns domain objects or DTOs chosen by the service boundary
- [ ] Runtime/UI never bypass services to reach repositories

