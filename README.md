# harness-skills

Agent Skills pack for Harness Engineering.

This repository contains the minimal public skill pack referenced by
`ハーネスエンジニアリング入門`. It helps coding agents keep a TypeScript
codebase inside a six-layer harness:

```text
types -> config -> repositories -> services -> runtime -> ui
```

## Skills

| Skill | Type | Focus |
| --- | --- | --- |
| `type-first-entity` | Playbook | Start new domain work from types and schemas |
| `config-boundary` | Reference | Keep `process.env` inside config |
| `repository-boundary` | Reference | Keep ORM/database access inside repositories |
| `service-use-case-boundary` | Reference | Keep use cases in services |
| `thin-runtime-handler` | Reference | Keep HTTP/queue/cron handlers thin |
| `typed-ui-boundary` | Reference | Keep UI typed and free of direct data access |
| `provider-boundary` | Reference | Wrap cross-cutting concerns in providers |
| `harness-layer-fix` | Playbook | Fix layer-boundary violations |
| `forward-only-layers` | Reference | Enforce forward-only dependencies |
| `harness-adr-write` | Playbook | Write ADRs for harness decisions |
| `harness-bootstrap` | Playbook | Introduce the harness into an existing repo |
| `harness-pr-review` | Playbook | Review PRs from a harness perspective |

## Install

Clone or add this repository as a submodule, then sync the skills into the
target agent directory:

```bash
git submodule add https://github.com/feel-flow/harness-skills.git .claude/harness-skills
node .claude/harness-skills/scripts/sync.mjs --target .claude/skills
```

You can also run the sync script from a standalone clone:

```bash
node scripts/sync.mjs --target /path/to/project/.claude/skills
```

See `adapters/` for Claude Code, Cursor, and GitHub Copilot usage notes.

## Versioning

This pack uses semver.

- MAJOR: Layer model or skill semantics change.
- MINOR: New skill or meaningful trigger changes.
- PATCH: Examples, wording, or checklist fixes.

