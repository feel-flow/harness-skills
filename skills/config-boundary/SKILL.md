---
name: config-boundary
description: Keep environment variables and deploy-time settings inside a typed config boundary
metadata:
  type: Reference
  origin: harness-engineering/ch5
  helpful: 0
  harmful: 0
  status: active
---

# Config Boundary

## Rules

1. Read `process.env` only in the config layer.
2. Validate required settings at startup.
3. Convert booleans and numbers before they leave config.
4. Do not expose secrets to client bundles.
5. Keep environment-specific branching inside config or provider setup.

## Anti-patterns

```ts
// NG: service reads process.env directly
const endpoint = process.env.BILLING_API_URL;
```

## Checklist

- [ ] `rg "process\\.env" src` only hits config files
- [ ] Missing required values fail early
- [ ] Client-safe config is separated from server-only config
- [ ] Tests can supply config without mutating global env repeatedly

