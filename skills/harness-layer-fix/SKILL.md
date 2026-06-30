---
name: harness-layer-fix
description: Fix six-layer harness violations reported by dependency-cruiser, ESLint, or review
metadata:
  type: Playbook
  origin: harness-engineering/ch12-13
  helpful: 0
  harmful: 0
  status: active
---

# Harness Layer Fix

## Steps

1. Identify the violated rule and source/target files.
2. Classify each file into `types`, `config`, `repositories`, `services`, `runtime`, or `ui`.
3. Prefer moving behavior to the correct layer over adding exceptions.
4. If an exception is truly required, create or update an ADR first.
5. Re-run the exact failing command.

## Checklist

- [ ] Violation is fixed without introducing a new reverse dependency
- [ ] No layer skip was added to hide the issue
- [ ] ADR exists for intentional exceptions
- [ ] `npm run harness:depcruise` or equivalent passes

