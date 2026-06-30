---
name: harness-bootstrap
description: Introduce the six-layer harness into an existing TypeScript project gradually
metadata:
  type: Playbook
  origin: harness-engineering/ch15
  helpful: 0
  harmful: 0
  status: active
---

# Harness Bootstrap

## Steps

1. Inventory current directories and map them to six layers.
2. Add path aliases that match the intended layer names.
3. Add dependency-cruiser / eslint-plugin-boundaries in warning mode first.
4. Record the adoption decision in an ADR.
5. Split cleanup PRs by layer.
6. Promote warnings to errors only after violations are resolved.

## Checklist

- [ ] Initial rules use warning severity
- [ ] `tsconfig` paths match layer names
- [ ] ADR for harness adoption is merged
- [ ] Cleanup PRs are small and layer-focused
- [ ] CI turns error-only after measured zero violations

