# Cursor Adapter

Cursor usage depends on the team's current rules setup. Keep the source of
truth in this repository and expose a short always-on rule that points the
agent to the relevant skill.

Example `.cursor/rules/harness.mdc`:

```markdown
This project uses the Harness Engineering six-layer model:
types -> config -> repositories -> services -> runtime -> ui.

Before changing imports, read `forward-only-layers`.
Before reviewing a PR, read `harness-pr-review`.
```

If your environment supports local skills, sync `skills/` into that local skill
root with `scripts/sync.mjs`.

